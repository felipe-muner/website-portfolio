// Every site in the portfolio, grouped for the switcher and the index page: real sites that are
// live in production first (external: true), then the templates by business type.

export interface PortfolioSite {
  href: string;
  name: string;
  brand: string;
  detail: string;
  /** Cover image for the /portfolio index. */
  cover: string;
  /** href is an absolute URL to a real production site (opens in a new tab). */
  external?: boolean;
}

export interface PortfolioGroup {
  label: string;
  /** Shareable anchor on the index page, e.g. /portfolio#villas. */
  slug: string;
  sites: readonly PortfolioSite[];
}

export const PORTFOLIO: readonly PortfolioGroup[] = [
  {
    label: "Live sites",
    slug: "live",
    sites: [
      { href: "https://curryleafvn.com", name: "Curry Leaf", brand: "Curry Leaf Indian Restaurant", detail: "Indian restaurant in Hanoi — dish slideshow, the full 65-dish menu in English & Vietnamese, live 'open now' badge", cover: "/img/layouts/curryleafvn-cover.jpg", external: true },
      { href: "https://drc-redesign.vercel.app", name: "DRC", brand: "DRC Tire · Da Nang Rubber", detail: "Redesign concept for Vietnam's tyre maker — every product, article and dealer from drc.com.vn, in Vietnamese & English", cover: "/img/layouts/drc-redesign-cover.jpg", external: true },
      { href: "https://kohphanganguide.com", name: "Koh Phangan Guide", brand: "Koh Phangan Like a Local", detail: "Insider ebook for the island — ten chapters of local picks, bought with one WhatsApp message", cover: "/img/layouts/kohphanganguide-cover.jpg", external: true },
      { href: "https://nestvote.vercel.app", name: "NestVote", brand: "NestVote", detail: "Where to sleep, eat and work, voted by travellers like you — separate ratings for nomads, volunteers and expats", cover: "/img/layouts/nestvote-cover.jpg", external: true },
      { href: "https://mgmaircon.vercel.app", name: "MGM Air", brand: "MGM Air Conditioning", detail: "Sunshine Coast air con specialists — rebuild of their site with services, a room-size guide and a quote form", cover: "/img/layouts/mgmaircon-cover.jpg", external: true },
      { href: "https://sitayavillas.vercel.app", name: "Sitaya", brand: "Sitaya Beachfront Villas", detail: "Beachfront villas on Koh Phangan — live Cloudbeds rates & availability, plus an AI WhatsApp concierge", cover: "/img/layouts/sitayavillas-cover.jpg", external: true },
      { href: "https://sampan-sigma.vercel.app", name: "Sampan", brand: "Sampan", detail: "Shop of goods from Vietnam, Thailand and China — shop by room, shipped across Brazil", cover: "/img/layouts/sampan-sigma-cover.jpg", external: true },
      { href: "https://lipemoves.com", name: "Lipe Moves", brand: "Lipe Moves", detail: "Felipe's own movement platform — programs, follow-along classes and a free hips PDF", cover: "/img/layouts/lipemoves.jpg", external: true },
      { href: "https://reprogramandtransform.com", name: "Reprogram & Transform", brand: "Dominique L. Versini", detail: "Hypnotherapy & RTT practice — how it works, testimonials and free-call booking", cover: "/img/layouts/reprogramandtransform-cover.jpg", external: true },
    ],
  },
  {
    label: "Gym & Fitness",
    slug: "gym",
    sites: [
      { href: "/gym/v7", name: "Ballast", brand: "Ballast Training Club", detail: "Island multi-discipline gym — slides floating on mist, photo tiles dealt from a deck, a lens that opens on the gym floor, a training week that runs sideways", cover: "/img/layouts/ballast-cover.jpg" },
      { href: "/gym/v6", name: "Chalk", brand: "Chalk Strength Club", detail: "Iron & chalk — 3D kettlebell slam, live gym clock, plate pricing", cover: "/img/layouts/chalk-cover.jpg" },
      { href: "/gym/v1", name: "Forge", brand: "Forge Strength Club", detail: "Brutalist black & orange, weekly board", cover: "/img/layouts/gym-deadlift.jpg" },
      { href: "/gym/v2", name: "Foundry", brand: "Foundry Gym", detail: "Industrial spec sheet, punch-card matrix", cover: "/img/layouts/gym-bright.jpg" },
      { href: "/gym/v3", name: "Velocity", brand: "Velocity Performance", detail: "Carbon & red, race-lane schedule", cover: "/img/layouts/gym-sled-push.jpg" },
      { href: "/gym/v4", name: "Champ", brand: "Champ's Athletic Club", detail: "Retro fight poster, month calendar", cover: "/img/layouts/gym-bodybuilder.jpg" },
      { href: "/gym/v5", name: "After Dark", brand: "Afterdark Fitness", detail: "Neon night gym, moon-phase calendar", cover: "/img/layouts/gym-dark-floor.jpg" },
      { href: "/muaythai", name: "Rai Sabai", brand: "Rai Sabai Muay Thai", detail: "Fight-bill poster, tale of the tape, timetable", cover: "/img/layouts/muaythai-1.jpg" },
    ],
  },
  {
    label: "Yoga & Wellness",
    slug: "yoga",
    sites: [
      { href: "/hypnotherapy", name: "Unknot", brand: "Reprogram & Transform", detail: "Hypnotherapist, redesign concept — a knot of threads that comes undone as you scroll, one gold strand for the root cause, sessions drawn to length and a message that writes itself", cover: "/img/layouts/unknot-cover.jpg" },
      { href: "/shambala", name: "Shambala", brand: "La Casa Shambala", detail: "Yoga teacher training school in six locations — dusk photo windows, a moon calendar of every 18-day course by location, booking requests, 28 teachers", cover: "/img/layouts/shambala-cover.jpg" },
      { href: "/physio", name: "Hinge", brand: "Hinge Physio & Sports Rehab", detail: "Island physio clinic — framed cell layout, sliced-photo movement lab, sticky 'where does it hurt' browser, call-back form", cover: "/img/layouts/physio-cover.jpg" },
      { href: "/yoga/v6", name: "Stillwater", brand: "Stillwater Yoga", detail: "Dusk lake — 3D stone cairn, a singing bowl to ring, live clock", cover: "/img/layouts/stillwater-cover.jpg" },
      { href: "/yoga/v1", name: "Sanctuary", brand: "Sanctuary Yoga", detail: "Warm sand & arches, week garden", cover: "/img/layouts/yoga-meditation-studio.jpg" },
      { href: "/yoga/v2", name: "Tide", brand: "Tide Studio", detail: "Eucalyptus chapters, moon & tide chart", cover: "/img/layouts/yoga-beach-group.jpg" },
      { href: "/yoga/v3", name: "Dawn", brand: "Dawn House", detail: "Sunrise gradient, sun-arc schedule", cover: "/img/layouts/yoga-sunset-pose.jpg" },
      { href: "/yoga/v4", name: "Journal", brand: "The Practice Journal", detail: "Editorial agenda, month in type", cover: "/img/layouts/yoga-fold-bw.jpg" },
      { href: "/yoga/v5", name: "Moonday", brand: "Moonday Yoga", detail: "Vermilion & cream, a month planned by the moon", cover: "/img/layouts/yoga-sunset-pose.jpg" },
      { href: "/retreat", name: "Sati", brand: "Sati Retreat", detail: "One quiet column, the day as a vertical rhythm", cover: "/img/layouts/retreat-4.jpg" },
    ],
  },
  {
    label: "Villas & Stays",
    slug: "villas",
    sites: [
      { href: "/divine", name: "Three Rings", brand: "Le Divine Comedie", detail: "Beach hotel, redesign concept — the logo laid in mosaic opens onto the pool, a day told as Inferno, Purgatorio and Paradiso, rooms drawn to scale in tiles, the real menu on a turning plate", cover: "/img/layouts/divine-cover.jpg" },
      { href: "/villa/v1", name: "Azure", brand: "Azure Villas", detail: "Classic luxury, teal & gold", cover: "/img/layouts/villa-pool-palms.jpg" },
      { href: "/villa/v2", name: "Palma", brand: "Palma Guesthouse", detail: "Boutique garden editorial", cover: "/img/layouts/villa-terrace-view.jpg" },
      { href: "/villa/v3", name: "Frame", brand: "Frame Villas", detail: "Minimal architectural, cobalt accents", cover: "/img/layouts/villa-exterior-white.jpg" },
      { href: "/villa/v4", name: "Selva", brand: "Selva Villas", detail: "Dark jungle luxe, brass lanterns", cover: "/img/layouts/villa-pool-night.jpg" },
      { href: "/villa/v5", name: "Postcard", brand: "Casa Coco", detail: "Playful retro travel postcards", cover: "/img/layouts/beach-turquoise.jpg" },
      { href: "/villa/v6", name: "Horizon", brand: "Laguna Bay Villas", detail: "Split hero, warm classic resort", cover: "/img/layouts/villa-home-pool.jpg" },
      { href: "/villa/v7", name: "Cinema", brand: "Laguna Bay Villas", detail: "Fullscreen slideshow, dark palm", cover: "/img/layouts/villa-pool-sunset.jpg" },
      { href: "/villa/v8", name: "Mosaic", brand: "Laguna Bay Villas", detail: "Editorial photo-grid hero", cover: "/img/layouts/villa-living-bright.jpg" },
      { href: "/villa/v9", name: "Arc", brand: "Laguna Bay Villas", detail: "Arched frames & scrolling ticker", cover: "/img/layouts/villa-bedroom-canopy.jpg" },
      { href: "/villa/v10", name: "Chapters", brand: "Laguna Bay Villas", detail: "Split-screen story chapters", cover: "/img/layouts/villa-luxury-house.jpg" },
      { href: "/realestate", name: "Baan & Bay", brand: "Baan & Bay Property", detail: "Search-first portal, featured spec spread, area guide", cover: "/img/layouts/villa-resort-aerial.jpg" },
      { href: "/biosphere-estate", name: "Isla Verde", brand: "Isla Verde Estate", detail: "Off-plan developer brochure — two-tone type, ROI cards, phase specs", cover: "/img/layouts/villa-luxury-house.jpg" },
      { href: "/biosphere", name: "Elements", brand: "Biosphere Land & Ecosystem Studio", detail: "Earth, water, wind & fire — element chapters", cover: "/img/layouts/biosphere-hero.jpg" },
      { href: "/biosphere-bambu", name: "Bambu", brand: "Biosphere Land & Ecosystem Studio", detail: "Ink-painted bamboo grove, scroll-painting rhythm", cover: "/img/layouts/biosphere-build.jpg" },
      { href: "/biosphere-build", name: "Raising", brand: "Biosphere Land & Ecosystem Studio", detail: "Scroll-built bamboo house — footing to ridge, phase by phase", cover: "/img/layouts/biosphere-build.jpg" },
      { href: "/biosphere-masterplan", name: "Masterplan", brand: "Biosphere Land & Ecosystem Studio", detail: "Dark drafting table — contours, sheets & coordinates", cover: "/img/layouts/biosphere-plan.jpg" },
      { href: "/biosphere-field", name: "Field Guide", brand: "Biosphere Land & Ecosystem Studio", detail: "Pale field-guide paper, dark herbarium plates", cover: "/img/layouts/biosphere-earth.jpg" },
    ],
  },
  {
    label: "Local Business",
    slug: "local",
    sites: [
      { href: "/bakery", name: "Okapi", brand: "Okapi Bakehouse", detail: "Neighbourhood bakery — a tray of this month's six bakes, an oven list that swells as you scroll, a 4 am shift that turns night into sunrise, cakes and gift cards", cover: "/img/layouts/bakery-cover.jpg" },
      { href: "/artist", name: "Vera Lind", brand: "Vera Lind Art", detail: "Visionary painter — a canvas you paint yourself, soul-portrait commissions, prints & hand-painted denim", cover: "/img/layouts/artist-cover.jpg" },
      { href: "/brasa", name: "Brasa", brand: "Brasa Fire Kitchen", detail: "Island open-fire restaurant — 3D charcoal pit you stoke, live kitchen clock, chilli-rated menu, table booking", cover: "/img/layouts/brasa-cover.jpg" },
      { href: "/blacklotus", name: "Black Lotus", brand: "Black Lotus Tattoo", detail: "Island tattoo studio — 3D forearm you place flash on and turn, flash sheet with try-on, three artists, aftercare", cover: "/img/layouts/blacklotus-cover.jpg" },
      { href: "/aircon", name: "Polar Air", brand: "Polar Air Conditioning", detail: "Sunshine Coast air con — 3D split system you drive with a remote, room sizer, coverage map", cover: "/img/layouts/aircon-cover.jpg" },
      { href: "/beanbowl", name: "Bean & Bowl", brand: "Bean & Bowl", detail: "All-day café — 3D coffee pour, live bowl builder, filterable menu", cover: "/img/layouts/beanbowl-cover.jpg" },
      { href: "/restaurant", name: "Ember", brand: "Ember", detail: "Open-fire restaurant, searchable menu", cover: "/img/layouts/food-dark-plate.jpg" },
      { href: "/cafe", name: "Crumb & Co.", brand: "Crumb & Co.", detail: "Bakery café, warm & rounded", cover: "/img/layouts/cafe-bread.jpg" },
      { href: "/barber", name: "Fade District", brand: "Fade District", detail: "Vintage barbershop, price list", cover: "/img/layouts/barber-chairs.jpg" },
      { href: "/dive", name: "Blue Reef Dive Supply", brand: "Blue Reef Dive Supply", detail: "Dive shop & centre — real gear catalogue, cart & checkout", cover: "/img/layouts/dive-fish-school.jpg" },
      { href: "/spa", name: "Lotus House", brand: "Lotus House Spa", detail: "Blush & sage spa, treatment menu", cover: "/img/layouts/spa-hot-stones.jpg" },
      { href: "/courier", name: "Wyvern", brand: "Wyvern Courier", detail: "Cinematic scroll-zoom hero, logistics", cover: "/img/layouts/courier-aerial-port.jpg" },
      { href: "/studio", name: "Nocturne", brand: "Nocturne Studio", detail: "Architecture studio, horizontal-scroll gallery", cover: "/img/layouts/studio-hero.jpg" },
      { href: "/coaching", name: "Jörg Panek", brand: "Jörg Panek", detail: "German trauma-coach, calm forest, breathing hero", cover: "/img/layouts/coach-forest-path.jpg" },
      { href: "/sacolaria", name: "Sacolaria Brasil", brand: "Sacolaria Brasil", detail: "Loja B2B de sacolas plásticas (pt-BR), carrinho + checkout", cover: "/img/layouts/sacolaria.svg" },
      { href: "/tattoo", name: "Lucky Hand", brand: "Lucky Hand Tattoo", detail: "Flash-sheet grid on aged paper, artist cards", cover: "/img/layouts/tattoo-1.jpg" },
      { href: "/cooking", name: "Som Tam Kitchen", brand: "Som Tam Kitchen", detail: "Recipe-card menu, chili-heat dots, market ticker", cover: "/img/layouts/cooking-1.jpg" },
      { href: "/coworking", name: "Beam", brand: "Beam Coworking", detail: "Grid-paper spec sheet, speed stats, price table", cover: "/img/layouts/coworking-1.jpg" },
    ],
  },
  {
    label: "Adventure & Nightlife",
    slug: "adventure",
    sites: [
      { href: "/goldenhour", name: "Golden Hour", brand: "Golden Hour Beach Club", detail: "West-coast beach club — 3D sunset you drag through the day, live club timeline, tappable deck map", cover: "/img/layouts/goldenhour-cover.jpg" },
      { href: "/rental", name: "Loop", brand: "Loop Island Rides", detail: "Roadside price board, film-strip fleet", cover: "/img/layouts/rental-3.jpg" },
      { href: "/boat", name: "Blue Horizon", brand: "Blue Horizon Boat Co.", detail: "Captain's chart, day plotted hour by hour", cover: "/img/layouts/boat-3.jpg" },
      { href: "/beachclub", name: "Sundown", brand: "Sundown Beach Club", detail: "Festival poster, noon-to-night colour ramp", cover: "/img/layouts/beachclub-1.jpg" },
      { href: "/fullmoon", name: "Lantern", brand: "Lantern Beach Sessions", detail: "Night almanac, real-phase CSS moon", cover: "/img/layouts/fullmoon-1.jpg" },
    ],
  },
] as const;

export const ALL_SITES: readonly PortfolioSite[] = PORTFOLIO.flatMap((g) => g.sites);
