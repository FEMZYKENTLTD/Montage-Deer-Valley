import type { LucideIcon } from 'lucide-react'
import {
  Accessibility,
  Baby,
  Briefcase,
  Bus,
  Car,
  Coffee,
  CookingPot,
  CigaretteOff,
  Dumbbell,
  Flag,
  Flower2,
  PawPrint,
  Shirt,
  Snowflake,
  Sparkles,
  Utensils,
  Waves,
  Wifi,
  Wine,
} from 'lucide-react'
import { business } from '../data/business'
import { Reveal } from './Reveal'

const icons: Record<string, LucideIcon> = {
  wifi: Wifi,
  breakfast: Coffee,
  parking: Car,
  accessible: Accessibility,
  pool: Waves,
  aircon: Snowflake,
  laundry: Shirt,
  business: Briefcase,
  pets: PawPrint,
  roomservice: Sparkles,
  kids: Baby,
  restaurant: Utensils,
  kitchen: CookingPot,
  shuttle: Bus,
  hottub: Flower2,
  spa: Flower2,
  fitness: Dumbbell,
  golf: Flag,
  bar: Wine,
  smokefree: CigaretteOff,
}

/** The 20 amenities verified on the listing, as a responsive grid. */
export function AmenityGrid() {
  return (
    <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {business.amenities.map((amenity, i) => {
        const Icon = icons[amenity.key] ?? Sparkles
        return (
          <Reveal
            key={amenity.key}
            delay={Math.min(i * 0.03, 0.3)}
            y={14}
            className="bg-bone"
          >
            <li className="flex h-full items-center gap-3.5 px-5 py-5 transition-colors duration-300 hover:bg-shell">
              <Icon className="h-5 w-5 shrink-0 text-copper" strokeWidth={1.6} aria-hidden="true" />
              <span className="text-[14px] font-medium leading-snug text-ink">{amenity.label}</span>
            </li>
          </Reveal>
        )
      })}
    </ul>
  )
}
