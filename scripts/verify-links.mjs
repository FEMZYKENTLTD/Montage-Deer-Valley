#!/usr/bin/env node
/**
 * Static link & asset verification for the Montage Deer Valley proposal site.
 *
 * Checks, straight from source:
 *  1. every internal route link resolves to a defined route
 *  2. every external link is well-formed and on an approved host
 *  3. every tel: link uses the verified telephone number
 *  4. every asset() reference exists in public/
 *  5. required static files exist (robots.txt, sitemap.xml, favicon, images)
 *
 * Exit code 0 = all checks passed.
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

const root = process.cwd()
let failures = 0
let checks = 0

const ROUTES = ['/', '/resort', '/stay', '/dining', '/experiences', '/location', '/enquire']
const ALLOWED_HOSTS = [
  'www.montage.com',
  'montage.com',
  'maps.app.goo.gl',
  'www.google.com',
  'google.com',
  'www.google.ca',
  'femzykentltd.github.io',
]
const VERIFIED_TEL = 'tel:+14356041300'

function fail(message) {
  failures += 1
  console.error(`  ✗ ${message}`)
}

function ok(message) {
  checks += 1
  console.log(`  ✓ ${message}`)
}

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) walk(full, out)
    else out.push(full)
  }
  return out
}

// ── Collect source files ──────────────────────────────────────
const sourceFiles = walk(join(root, 'src')).filter((f) =>
  ['.ts', '.tsx'].includes(extname(f)),
)
const indexHtml = readFileSync(join(root, 'index.html'), 'utf8')
const allSource = sourceFiles.map((f) => readFileSync(f, 'utf8')).join('\n')

console.log('\n1) Internal route links')
const internalLinks = new Set(
  [...allSource.matchAll(/\b(?:to|path)=["'](\/[^"']*)["']/g)].map((m) => m[1]),
)
for (const link of internalLinks) {
  const base = link.split('#')[0]
  if (ROUTES.includes(base)) ok(`internal route ${link}`)
  else fail(`internal link "${link}" does not match any defined route`)
}
for (const route of ROUTES) {
  if (route === '/' || internalLinks.has(route)) ok(`route ${route} is linked somewhere`)
  else fail(`route ${route} is never linked from the source`)
}

console.log('\n2) External links')
const externalLinks = new Set(
  [...allSource.matchAll(/\bhref=["'](https?:\/\/[^"']+)["']/g)].map((m) => m[1]),
)
// hrefs passed as string literals inside template expressions, e.g. href={business.website}
for (const m of allSource.matchAll(/https?:\/\/[^\s"'`)]+/g)) {
  const url = m[0].replace(/[.,]$/, '')
  if (!url.includes('${')) externalLinks.add(url)
}
for (const raw of externalLinks) {
  try {
    const url = new URL(raw)
    if (url.protocol !== 'https:') fail(`insecure link ${raw}`)
    else if (!ALLOWED_HOSTS.includes(url.hostname)) fail(`host not approved: ${raw}`)
    else ok(`external ${url.hostname}${url.pathname.slice(0, 40)}`)
  } catch {
    fail(`malformed URL: ${raw}`)
  }
}

console.log('\n3) Telephone links')
const dataFile = readFileSync(join(root, 'src/data/business.ts'), 'utf8')
const declaredTels = [
  ...dataFile.matchAll(/href:\s*['"](tel:[^'"]+)['"]/g),
].map((m) => m[1])
const literalTels = [
  ...allSource.matchAll(/href=["'](tel:[^"']+)["']/g),
].map((m) => m[1])
const sharedTelUsages = (allSource.match(/business\.phone\.href/g) ?? []).length
const allTels = [...new Set([...declaredTels, ...literalTels])]

if (allTels.length === 0 && sharedTelUsages === 0)
  fail('no telephone links found in source')
for (const tel of allTels) {
  if (tel === VERIFIED_TEL) ok(`verified ${tel}`)
  else fail(`unverified telephone link: ${tel}`)
}
if (sharedTelUsages > 0) {
  if (declaredTels.includes(VERIFIED_TEL))
    ok(`business.phone.href used ${sharedTelUsages}× → ${VERIFIED_TEL}`)
  else fail('business.phone.href does not point at the verified number')
}

console.log('\n4) Asset references')
const assetRefs = new Set([...allSource.matchAll(/asset\(["']([^"']+)["']\)/g)].map((m) => m[1]))
if (assetRefs.size === 0) fail('no asset() references found')
for (const ref of assetRefs) {
  if (existsSync(join(root, 'public', ref))) ok(`public/${ref}`)
  else fail(`missing public/${ref}`)
}

console.log('\n5) Required static files')
const requiredFiles = [
  'public/robots.txt',
  'public/sitemap.xml',
  'public/favicon.svg',
  'public/images/hero-winter.webp',
  'README.md',
  'index.html',
  '.github/workflows/deploy.yml',
]
for (const file of requiredFiles) {
  if (existsSync(join(root, file))) ok(file)
  else fail(`missing ${file}`)
}

// index.html references
for (const m of indexHtml.matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) {
  const ref = m[1].replace(/^\.\//, '')
  if (existsSync(join(root, 'public', ref)) || existsSync(join(root, 'dist', ref)))
    ok(`index.html → ${ref}`)
  else fail(`index.html references missing file ${ref}`)
}

// robots.txt must point at a live sitemap location
const robots = readFileSync(join(root, 'public/robots.txt'), 'utf8')
if (/Sitemap: https:\/\/femzykentltd\.github\.io\/Montage-Deer-Valley\/sitemap\.xml/.test(robots))
  ok('robots.txt sitemap URL')
else fail('robots.txt sitemap URL incorrect')

// ── Summary ───────────────────────────────────────────────────
console.log(`\n${checks} checks passed, ${failures} failed.\n`)
process.exit(failures > 0 ? 1 : 0)
