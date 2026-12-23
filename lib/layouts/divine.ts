// Everything the /divine page says about Le Divine Comedie. Facts come from divinecomedyhotel.com
// (rooms, prices, menus, terms), their Instagram bio (15 rooms) and the Booking.com and Trip.com
// listings seen on 2026-12-23. Prices are the ones printed on their site, to be confirmed.

export const HOTEL = {
  email: "ledivinecomedie@gmail.com",
  phone: "+66 91 851 8402",
  tel: "tel:+66918518402",
  address: "14/8 Moo 1, Baan Tai, Koh Phangan, Surat Thani 84280",
  map: "https://www.google.com/maps/search/?api=1&query=Le+Divine+Comedie+Beach+Resort+Koh+Phangan",
  instagram: "https://www.instagram.com/ledivinecomedie/",
  facebook: "https://www.facebook.com/ledivinecomedie/",
  /** The working one of the two booking links on their site; the other answers "Invalid API Key". */
  booking: "https://booking.staygrid.com/webv2/index/index/key/e9e758390d18b2211cced65bef28f2901616732254605d605e82451____bmwvUTFZWER4eTlGTUY5UVFyMi9ZMTJ4VHg3VnMvZ28xN1JFeGhQR3c1NXFsdkJvdEx6cS82WmFVU3pRT0FWak5kVEYyckJJSnc5MXhlZVE5N2VzSHJtM3JkcVhObStrcHQ1bUhZT1F5WkUxOUw0eDFGZUpEWHpwSjIvelhNdjc%257C",
} as const;

export interface Realm { id: string; name: string; when: string; text: string; list: string[]; photo: string; alt: string; ground: string; tiles: [string, string, string] }

/** Dante's three books, read as one day at the hotel. */
export const REALMS: Realm[] = [
  {
    id: "inferno", name: "Inferno", when: "After dark",
    text: "The pool lights come on, the bar starts to glow and the island's moon parties are a short taxi away.",
    list: ["Cocktails with your feet in the pool", "Half Moon and Black Moon parties around Baan Tai", "Full Moon Party at Haad Rin, 12 minutes by road"],
    photo: "/img/divine/night.webp", alt: "The bar glowing at night, reflected in the green water of the pool",
    ground: "#c4161c", tiles: ["#f69520", "#1a0a08", "#ffc81e"],
  },
  {
    id: "purgatorio", name: "Purgatorio", when: "The morning after",
    text: "Nobody is counting the hours. Breakfast waits for you, whatever time your morning starts.",
    list: ["Breakfast from 7:30, or whenever you wake", "Infrared sauna, free for guests", "Fitness room, and terraces among the palms"],
    photo: "/img/divine/terraces.webp", alt: "Pale green rooftop terraces with a hammock, surrounded by trees",
    ground: "#0c7942", tiles: ["#a6dd7c", "#06351d", "#f69520"],
  },
  {
    id: "paradiso", name: "Paradiso", when: "All day long",
    text: "An infinity pool that ends where the beach begins, with Koh Samui on the horizon.",
    list: ["Infinity pool with a swim-up bar", "Sunbeds on the grass, facing the sea", "Badminton on the sand"],
    photo: "/img/divine/aerial.webp", alt: "The hotel's pool and lawn seen from above, right on the beach among palm trees",
    ground: "#0a7f8c", tiles: ["#ffc81e", "#064a55", "#8fe3dc"],
  },
];

export interface Room { id: string; name: string; m2: number; price: number; bed: string; sleeps: number; text: string; extra: string; ground: string; tile: string; photos: { src: string; alt: string }[] }

const photos = (id: string, ...alts: string[]) => alts.map((alt, i) => ({ src: `/img/divine/${id}-${i + 1}.webp`, alt }));

export const ROOMS: Room[] = [
  {
    id: "bungalow", name: "Bungalow", m2: 44, price: 1200, bed: "King bed", sleeps: 3,
    text: "On the ground floor, step-free, with a private rooftop terrace, a walk-in closet and a sofa that turns into a third bed.",
    extra: "Private rooftop terrace", ground: "#ffc81e", tile: "#1f7f9c",
    photos: photos("bungalow", "Bungalow with a red wall, a floating red bed and a mosaic of two swimmers", "Yellow bungalow with a blue mosaic desk and a painting of horses", "Yellow and orange bungalow with a pale blue mosaic desk", "Bungalow bathroom covered in orange mosaic"),
  },
  {
    id: "deluxe", name: "Deluxe", m2: 32, price: 1000, bed: "King bed", sleeps: 2,
    text: "Bright and airy, with a terrace made for long afternoons. It can be connected to a Standard room.",
    extra: "Terrace", ground: "#a6dd7c", tile: "#2f5560",
    photos: photos("deluxe", "Deluxe room with a curved lime green shelf and a floating bed", "Terrace of a Deluxe room with white chairs and tall potted plants", "Velvet cushions and a wire lamp on a Deluxe bed", "Deluxe bathroom with fine yellow mosaic"),
  },
  {
    id: "superior", name: "Superior", m2: 24, price: 900, bed: "Queen bed", sleeps: 2,
    text: "On the first floor, with French windows that open onto a balcony with a table for two.",
    extra: "Balcony", ground: "#cfe8ea", tile: "#7a3f2b",
    photos: photos("superior", "Superior room with a raised bed and sculpted white shelves", "Balcony of a Superior room looking back into the room", "Superior room with sliding doors open to the balcony", "Superior bathroom with black and white mosaic"),
  },
  {
    id: "standard", name: "Standard", m2: 18, price: 800, bed: "King bed", sleeps: 2,
    text: "The small one, for one person or two who travel light. Still a king bed, a coffee machine and a balcony of its own.",
    extra: "Small balcony", ground: "#ff8a5c", tile: "#8d2f1f",
    photos: photos("standard", "Standard room with a sculpted bed on a wooden platform", "Hand-shaped headboard of a Standard room with two lamps", "Balcony table among the plants", "Standard bathroom with a curved wall and coral mosaic"),
  },
];

export const IN_EVERY_ROOM = ["air conditioning", "smart TV", "minibar", "coffee machine", "kettle", "safe", "iron", "hairdryer", "walk-in shower"];

export interface Course { id: string; name: string; note: string; plate: string; alt: string; ink: string; dishes: [name: string, price: number, what: string][] }

export const MENU: Course[] = [
  {
    id: "burmese", name: "Burmese", note: "Myanmar on a plate: sour, crunchy and full of herbs.", plate: "/img/divine/plate-burmese.webp", alt: "Mohinga, a Burmese noodle soup with egg and coriander", ink: "#ffc81e",
    dishes: [["Mohinga", 280, "Myanmar's national dish: fish soup, rice noodles, herbs, boiled egg"], ["Lahpet Thoke", 110, "Pickled tea leaf, cabbage, fried garlic, split peas"], ["Ong Nho", 210, "Chicken in coconut broth with egg noodles and gourd fritters"], ["Bae Zong Hin", 280, "Prawns with mango, coconut milk, turmeric and lemongrass"]],
  },
  {
    id: "thai", name: "Thai", note: "Chicken, pork or tofu. Prawns are 40 ฿ more.", plate: "/img/divine/plate-thai.webp", alt: "Thai stir-fry with cashew nuts and peppers", ink: "#a6dd7c",
    dishes: [["Pad Thai", 120, "Rice noodles stir-fried with egg, tofu and vegetables"], ["Massaman", 210, "Mild southern curry with potatoes, peanuts and cinnamon"], ["Tom Kha", 220, "Sweet, creamy soup with galangal"], ["Som Tam", 110, "Green papaya salad, as spicy as you ask"]],
  },
  {
    id: "world", name: "World", note: "For the day you miss home.", plate: "/img/divine/plate-world.webp", alt: "Falafel with houmous, yoghurt sauce and salad", ink: "#f69520",
    dishes: [["Mediterranean Plate", 250, "Homemade falafel and houmous, cucumber yoghurt, pita"], ["Tenderloin Burger", 290, "190 g ground beef, French fries, a choice of sauces"], ["Moroccan Meatballs", 330, "Tomato and ras el hanout, minty couscous"], ["Banh Mi", 210, "Pork or tofu, pickled carrot, coriander, spicy mayonnaise"]],
  },
  {
    id: "sea", name: "From the sea", note: "King fish and barracuda are wild-caught local fish.", plate: "/img/divine/plate-sea.webp", alt: "Seafood basket with prawns, clams and mussels", ink: "#8fe3dc",
    dishes: [["Seafood Basket", 560, "King prawns, barracuda, clams and mussels in white wine"], ["King Fish Steak", 350, "With glazed sweet potato, rice and salad"], ["Barracuda Fillet", 290, "With glazed sweet potato, rice and salad"], ["Seafood Pasta", 300, "Barracuda, mussels and clams, butter and garlic"]],
  },
  {
    id: "sweet", name: "Sweet, frozen", note: "Dessert, or something stronger from the pool bar.", plate: "/img/divine/plate-sweet.webp", alt: "Mango with sticky rice and coconut cream", ink: "#ffc81e",
    dishes: [["Mango Sticky Rice", 110, "With coconut cream"], ["Café Gourmand", 180, "An espresso and a selection of small sweets"], ["Divine Comedie Frozen", 250, "Vodka, Baileys, sugar cane, espresso"], ["Thaipirinha", 250, "Chalong Bay rum, fresh ginger, lemon, red chilli"]],
  },
];

/** Straight-line-ish bearings, distances by road from the hotel's own contact page. */
export const PLACES = [
  { name: "Thong Sala", what: "Town, night market, ferry pier", km: 4.2, min: 7, angle: 200 },
  { name: "Haad Rin", what: "Full Moon Party, ferry pier", km: 7, min: 12, angle: 38 },
] as const;

export const FREE = ["Infrared sauna", "Fitness room", "Foosball", "Wi-Fi everywhere", "Parking", "Infinity pool"];
export const ALSO = ["Swim-up bar", "Sunbeds and pool towels", "Outdoor pool table", "Beach badminton", "Motorbike and car rental", "Tours and transfers", "Money exchange"];

export const GOOD_TO_KNOW: [string, string][] = [
  ["When can I arrive?", "Check-in starts at 15:00 and check-out is until 12:00. Ferry late? There is no curfew."],
  ["Are children welcome?", "Yes, at any age. Up to 5 years old they stay free in your bed. An extra bed costs 300 ฿ a night for ages 2 to 6, and 600 ฿ from 7."],
  ["How do I get there from the pier?", "Shared taxis wait at Thong Sala and Haad Rin piers and cost around 100 ฿ per person. Tell the hotel your ferry and they can arrange a pickup."],
  ["Can I cancel?", "It depends on the rate you choose. Flexible bookings are free to cancel until 30 days before you arrive. The booking page shows the rule before you confirm."],
  ["Can I bring my pet?", "Not at this hotel, sorry."],
  ["How can I pay?", "Visa, Mastercard and JCB, or PayPal online. There is no damage deposit."],
];

const DAY = 86_400_000;

/** The next full moon after `from` (Meeus, main terms only: right to within a few minutes). */
export function nextFullMoon(from: number): number {
  const rad = Math.PI / 180;
  let k = Math.floor((from / DAY + 2440587.5 - 2451550.09766) / 29.530588861) - 0.5;
  for (;;) {
    const sun = (2.5534 + 29.1053567 * k) * rad;
    const moon = (201.5643 + 385.81693528 * k) * rad;
    const node = (160.7108 + 390.67050284 * k) * rad;
    const day = 2451550.09766 + 29.530588861 * k - 0.40614 * Math.sin(moon) + 0.17302 * Math.sin(sun) + 0.01614 * Math.sin(2 * moon)
      + 0.01043 * Math.sin(2 * node) + 0.00734 * Math.sin(moon - sun) - 0.00515 * Math.sin(moon + sun);
    const at = (day - 2440587.5) * DAY - 69_000;
    if (at > from) return at;
    k += 1;
  }
}

/** Minutes since midnight on the island (UTC+7, no summer time). */
export const islandMinutes = (now: number) => Math.floor((now + 7 * 3_600_000) / 60_000) % 1440;
