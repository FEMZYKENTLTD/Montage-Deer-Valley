/**
 * All verified business facts for the Montage Deer Valley proposal site.
 *
 * Source of truth: the assigned Google Maps listing
 * (https://maps.app.goo.gl/msAYxpv4d7FkyVsc6), resolved 13 December 2026.
 * Nothing in this file may be extended with unverified claims.
 */

export const business = {
  name: 'Montage Deer Valley',
  category: '5-star hotel',
  industry: 'Hospitality — luxury ski resort',
  rating: 4.7,
  reviewCount: 1761,
  photoCount: 1666,

  address: {
    street: '9100 Marsac Ave',
    city: 'Park City',
    state: 'UT',
    zip: '84060',
    country: 'USA',
    formatted: '9100 Marsac Ave, Park City, UT 84060',
    plusCode: 'JF8Q+C5 Park City, Utah',
  },

  coordinates: { lat: 40.6160648, lng: -111.5120823 },

  phone: { display: '(435) 604-1300', href: 'tel:+14356041300' },

  website: 'https://www.montage.com/deervalley/',
  listingUrl:
    'https://maps.app.goo.gl/msAYxpv4d7FkyVsc6',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=40.6160648%2C-111.5120823',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=40.6160648%2C-111.5120823&z=14&output=embed',

  checkIn: '4:00 PM',
  checkOut: '12:00 PM',

  /** Verbatim from the listing's hotel details. */
  description:
    'This high-end, American craftsman-style ski-in/ski-out resort is 3.8 miles from the center of Park City and 36.2 miles from Downtown Salt Lake City.',

  distances: [
    { label: 'Center of Park City', value: '3.8 miles' },
    { label: 'Downtown Salt Lake City', value: '36.2 miles' },
  ],

  /** Icon keys are resolved to Lucide icons in AmenityGrid. */
  amenities: [
    { key: 'wifi', label: 'Free Wi-Fi' },
    { key: 'breakfast', label: 'Paid breakfast' },
    { key: 'parking', label: 'Parking' },
    { key: 'accessible', label: 'Accessible' },
    { key: 'pool', label: 'Indoor and outdoor pool' },
    { key: 'aircon', label: 'Air-conditioned' },
    { key: 'laundry', label: 'Laundry service' },
    { key: 'business', label: 'Business center' },
    { key: 'pets', label: 'Pet-friendly' },
    { key: 'roomservice', label: 'Room service' },
    { key: 'kids', label: 'Kid-friendly' },
    { key: 'restaurant', label: 'Restaurant' },
    { key: 'kitchen', label: 'Kitchens in some rooms' },
    { key: 'shuttle', label: 'Airport shuttle' },
    { key: 'hottub', label: 'Hot tub' },
    { key: 'spa', label: 'Spa' },
    { key: 'fitness', label: 'Fitness center' },
    { key: 'golf', label: 'Golf course' },
    { key: 'bar', label: 'Bar' },
    { key: 'smokefree', label: 'Smoke-free' },
  ] as const,

  /** Directory sections shown on the listing. */
  directoryCounts: [
    { label: 'Food & Drink', count: 7 },
    { label: 'Shopping', count: 1 },
    { label: 'Health & Beauty', count: 1 },
    { label: 'Other', count: 1 },
  ],

  /** Venues displayed in the listing's on-site directory. */
  venues: [
    {
      name: 'Apex',
      type: 'Continental restaurant',
      floor: 'Floor 1',
      price: '$$$',
      rating: 4.1,
      reviews: 108,
      opens: 'Opens 7:00 AM',
      note: 'Continental dining at the heart of the resort.',
    },
    {
      name: "Daly's Pub & Rec",
      type: 'Pub',
      floor: 'Floor 1',
      price: '$$$',
      rating: 4.2,
      reviews: 55,
      opens: 'Opens 2:00 PM',
      note: 'A relaxed pub setting on the ground floor.',
    },
    {
      name: 'Yama Sushi',
      type: 'Sushi restaurant',
      floor: 'Floor 1',
      price: undefined,
      rating: 4.3,
      reviews: 26,
      opens: 'Opens 5:30 PM (Tue)',
      note: 'Sushi restaurant listed on the property directory.',
    },
    {
      name: 'Spa Montage Deer Valley',
      type: 'Spa',
      floor: 'Floor 4',
      price: undefined,
      rating: 4.5,
      reviews: 94,
      opens: 'Opens 8:00 AM',
      note: 'The property spa, listed on Floor 4.',
    },
  ],

  /**
   * "From the owner" post published on the listing.
   * Quoted as the property wrote it.
   */
  ownerPost: {
    title: 'Long Weekends in the Snow',
    date: 'Nov 24, 2026',
    body: "Spend Martin Luther King Jr. Weekend immersed in the best of the season, with curated activities for the whole family. Whether you choose to gather around the fire pit for evening s'mores or spend the day on sunlit slopes, our destination sets the stage for a joy-filled retreat.",
    url: 'https://www.montage.com/deervalley/experiences/excursions/?categories=Holiday',
  },

  /** Room options as shown in the listing's rate cards. */
  roomOptions: ['1 king bed', '2 queen beds'],
} as const

export type Amenity = (typeof business.amenities)[number]
export type Venue = (typeof business.venues)[number]

/** Photo credits — imagery gathered from public sources for this proposal. */
export const photoCredits = [
  'Google Maps listing photographs',
  'montage.com',
  'Travel Weekly / IcePortal',
  'Forbes Travel Guide',
  'Rocky Mountain Getaways',
  'Visit Park City',
  'Travel + Leisure',
]
