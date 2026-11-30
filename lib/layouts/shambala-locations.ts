// La Casa Shambala (/shambala): the six teacher-training venues, ported from
// lacasashambala.com (location pages, booking forms and the Black Friday list).
// Text is the school's own; dates are calendar days (arrival → graduation day).

export type LocationSlug = "koh-phangan" | "monchique" | "cadiz" | "ibiza" | "arafo" | "la-finca";

export type Season = "Low season" | "High season";

export interface CourseDate {
  /** Arrival day, YYYY-MM-DD. */
  start: string;
  /** Departure / graduation day, YYYY-MM-DD. */
  end: string;
  season?: Season;
  /** Offer printed next to the date on the site, e.g. "Save €300". */
  note?: string;
}

export interface PriceLine {
  label: string;
  amount: number;
}

export interface RoomPackage {
  name: string;
  prices: PriceLine[];
  /** "Per person sharing", "Entire room"… */
  basis: string;
  detail?: string;
  image: string;
}

export interface TravelLeg {
  title: string;
  lines: string[];
}

export interface ShambalaLocation {
  slug: LocationSlug;
  /** Short name used in selects and the calendar. */
  name: string;
  /** "Koh Phangan, Thailand" */
  place: string;
  country: string;
  region: string;
  venue: string;
  currency: "THB" | "EUR";
  /** Dot colour in the moon calendar (on the night ground). */
  accent: string;
  hero: string;
  /** Photo for the home "Choose your paradise" window. */
  card: string;
  gallery: string[];
  join: string;
  greeting?: string;
  tagline?: string;
  /** Home / locations page blurb. */
  blurb: string;
  expect: { title: string; paragraphs: string[] };
  dates: CourseDate[];
  program: string[];
  freeCall?: string;
  venueDetails: { title: string; paragraphs: string[]; address?: string; phone?: string; mapUrl?: string };
  accommodation: { paragraphs: string[]; rooms?: { title: string; body: string }[] };
  packagesNote: string;
  packages: RoomPackage[];
  packageExtras?: string[];
  food: { title: string; paragraphs: string[]; quote: { text: string; author: string } };
  inclusions: string[];
  scheduleNote: string;
  notIncluded: string;
  area: string[];
  travel: { intro: string[]; legs: TravelLeg[]; outro: string[] };
  testimonials: string[];
  usefulTitle: string;
  useful: string[];
  restaurants?: string[];
  petsNote: boolean;
  joinTitle: string;
  joinText: string;
}

const IMG = "/img/shambala";
const VIDEO = "https://www.lacasashambala.com/wp-content/uploads";

/** The shared plant-based food copy used on the Thailand, Monchique, Cádiz and Arafo pages. */
const FOOD_CLASSIC = [
  "La Casa Shambala will offer you a healthy vegetarian/vegan diet for this training. Our menus are created to promote spiritual, mental, and physical health that aligns with the philosophy we practice. The yogic diet is based on the yoga principles of purity (sattva), nonviolence (ahimsa), and balanced living.",
  "Based in the concept of “Ahimsa” which carries the principle of not causing harm to any living being, we offer a diet that is vegetarian, following the main concept of Macrobiotic and Ayurveda (tridoshic dishes) diet, with a balance of pure fresh fruit, vegetables, cooked whole grains, legumes, nuts and seeds, using a combination of both raw and cooked foods.",
  "Day by day, we offer a menu that is designed in such a way that you receive the necessary amount of protein, minerals and carbohydrates that accompanies your nutritional needs during training. Making food our medicine, and thinking of our medicine as our food.",
  "You will receive 3 delicious meals per day (not included on the days off) to nourish and increase physical and mental vitality making it easier to experience clarity, lightness and peace of mind. The quality of the diet you receive while training is of vital importance to us, which is why we acquire true and locally sourced ingredients combined in very carefully thought-out recipes cooked with love and care, so that you can detoxify the body in a paced manner during the YTTC process and with that peel another layer back to our true selves.",
  "Allergies, intolerances or special diet? Let us know, we will be happy to cater the perfect food for you.",
];

/** The newer vegan menu copy used on the Ibiza and La Finca pages. */
const FOOD_VEGAN = [
  "La Casa Shambala will be nourishing you with a healthy vegan menu throughout the training. Our meals are designed to support your physical, mental, and spiritual wellbeing. Our meals are aligned with yogic principles like purity (sattva), non-violence (ahimsa), and balanced living.",
  "Our kitchen blends Ayurvedic and macrobiotic influences, offering fresh fruits, vegetables, whole grains, legumes, nuts, and seeds in a mix of raw and cooked dishes. Every meal is thoughtfully prepared to give you the nutrients you need during training, helping you feel clear, energised, and grounded.",
  "You’ll enjoy three delicious meals a day (except on days off), all made with locally sourced ingredients and lots of love — supporting gentle detoxification and deeper self-connection throughout your YTTC.",
  "Got allergies or special dietary needs? Just let us know. We’re happy to create the perfect menu for you.",
];

const QUOTE_FEAR = { text: "Feel the fear and do it anyway.", author: "Amy Ippoliti" };
const QUOTE_OTHER_SIDE = { text: "Everything you’ve ever wanted is sitting on the other side of fear.", author: "George Addair" };

const PROGRAM_CLASSIC = [
  "If you are longing to take the first step into a deeper journey of inner discovery, this course is a leap into that journey. Our program is truly special, not only for its content and practice but also for the loving intention that we put into every part of it. Our curriculum and philosophy are focused on traditional Hatha yoga. As you will learn during the course, Hatha yoga is a way of approaching life, and the asana practice is only one of the eight limbs of the Hatha philosophy. You will learn how to integrate the empathetic and spiritual practice of Hatha into your life, learning how to exist in the spiritual world and the modern-day world we are all accustomed to. Vinyasa is a more modern form of yoga that comes from the Hatha Asana practice. Vinyasa focuses on using breath with movement, harmonizing each movement in the yoga flow with an inhale or an exhale. No two vinyasa classes are the same and we will teach you how to sequence beautiful Vinyasa flows that will embody your unique teaching style.",
  "Besides teaching the Hatha philosophy: this course also puts a focus on teaching traditional Ayurveda; the ayurvedic diet, learning about your Ayurvedic profile (the doshas), using Ayurveda for preventative health and wellness. As a yoga teacher, it’s important to understand human anatomy and how yoga influences our bodies on an anatomical level. Our course teaches anatomy from its more traditional biological standpoint as well as the conjunction between yogic philosophy and biological principles. This is so that our students can understand on a biological level, why a yoga asana practice makes us feel better. Our yoga asana classes are traditional Hatha, yin/restorative yoga, and Vinyasa. Students will finish our TTC with knowledge in teaching all three varieties of yoga classes.",
];

const PROGRAM_DEEPER = [
  "If you are looking for a deeper connection with your inner self, to elevate your knowledge of yoga practices and philosophy, or to create a new career path that’s aligned with your beliefs and values, this course is for you. Our training is truly unique, with each content and practice created with pure love and nourishing intention. Our curriculum and philosophy focus on traditional Hatha yoga, diving deep into the eight limbs of Hatha philosophy. You will learn how to integrate the empathetic and spiritual practice of Hatha into your life, learning not only how to exist, but how to flourish and elevate in both your inner and outer world. Vinyasa is a modern form of yoga that comes from the Hatha asana practice and focuses on harmonizing breath with every movement in the yoga flow. No two vinyasa classes are the same and we will teach you how to sequence beautiful Vinyasa flows that will embody your unique teaching style.",
  "This course also explores the teachings of traditional Ayurveda like the ayurvedic diet, your Ayurvedic profile (the doshas) and using Ayurveda for preventative health and wellness. As a yoga teacher, it’s important to understand human anatomy and how yoga influences our bodies from an anatomical level. Our course teaches anatomy from a traditional and biological standpoint as well as the conjunction between yogic philosophy and biological principles. This is so that our students can understand, from a biological level, why asana practice makes us feel better.",
  "This yoga teacher training certifies you in Hatha and Vinyasa styles, however, during your training you will get a taste of other types of yoga, especially Yin/restorative yoga.",
];

const MIXED_ROOMS =
  "Our shared rooms and dorms are mixed gender (though often all female). If you’d prefer a single-sex room, please request it when booking — we’ll do our best to accommodate you and ensure everyone feels welcome and at ease.";

const FAMILY =
  "Become a part of our global La Casa Shambala family and share and receive the gifts of love, knowledge, energy and acceptance, all while becoming a fully certified yoga teacher.";

const JOIN_TEXT =
  "Embark on a journey of self-discovery and ancient wisdom through the powerful path of yoga. Find your power and guide others to ignite their fires so we can brighten up our world in unity.";

const SCHEDULE_NOTE =
  "This schedule is just a template and might have variations. It may start 30 minutes earlier or later depending on the time of year and may include special classes and workshops.";

const freeCall = (place: string) =>
  `Traveling all the way to ${place} for 18 days is a big commitment. If you have any questions arising about getting there, the program, the teachers, the food, or anything else, please feel free to book a free 20-minute call with our super friendly and kind yoga teacher.`;

const ANTIGEN = "For everyone’s safety and well-being, we suggest you do a rapid antigen test before arrival.";
const BIODEGRADABLE =
  "As an environmentally friendly community, we ask you to only bring natural and biodegradable products that do not harm the environment (bathroom products/sunscreen/repellent).";

export const PETS_NOTE =
  "We appreciate our furry friends, but to maintain a focused environment for our yoga practice, pets are not permitted at our venues. Their well-being deserves full attention, which your busy schedule during this program would not allow. We kindly ask that you make alternative arrangements for your pets if you’re traveling with them. Thank you for your understanding!";

export const SHAMBALA_LOCATIONS: ShambalaLocation[] = [
  {
    slug: "koh-phangan",
    name: "Koh Phangan",
    place: "Koh Phangan, Thailand",
    country: "Thailand",
    region: "Gulf of Thailand",
    venue: "La Casa Shambala Community",
    currency: "THB",
    accent: "#ffbc7d",
    hero: `${IMG}/kp/hero.webp`,
    card: `${IMG}/kp/venue-1.webp`,
    gallery: [`${IMG}/kp/venue-2.webp`, `${IMG}/kp/venue-3.webp`, `${IMG}/kp/venue-4.webp`, `${IMG}/kp/venue-5.webp`, `${IMG}/kp/venue-6.webp`, `${IMG}/kp/carousel-2.webp`],
    join: `${IMG}/kp/join.webp`,
    greeting: "Sawasdee ka!",
    blurb:
      "Thailand is the home of La Casa Shambala. Our first seeds have been planted here in 2017 and since then our roots have been spreading all around the world, touching the hearts and yoga mats of many. Known as the place of the smiles, our island of Koh Phangan is surrounded by turquoise waters and beautiful jungles. Join us for Thai food, tropical life and the experience of our Yoga centre permaculture project, a little organic piece of art, where volunteers, students and the team share a life-changing journey within.",
    expect: {
      title: "What to expect",
      paragraphs: [
        "18-days life changing retreat at La Casa Shambala community’s very first home on the beautiful island of Koh Phangan. More than a yoga centre but a little community built and modelled with love on the concept of permaculture, nestled in the jungle surrounded by the magic of a tropical island. An idyllic setting for a journey of yoga, self-discovery, growth, meditation, health while learning more about self-sustainable living.",
        "Immerse yourself in the traditional teachings of Hatha and Vinyasa yoga, detox your mind and body and reconnect with your true, inner and powerful self.",
        FAMILY,
      ],
    },
    dates: [
      { start: "2026-11-17", end: "2026-12-04" },
      { start: "2026-12-11", end: "2026-12-28" },
      { start: "2027-01-05", end: "2027-01-22", season: "High season" },
      { start: "2027-01-30", end: "2027-02-16", season: "High season" },
      { start: "2027-02-23", end: "2027-03-12", season: "High season" },
      { start: "2027-03-21", end: "2027-04-07", season: "Low season" },
      { start: "2027-04-15", end: "2027-05-02", season: "Low season" },
      { start: "2027-05-26", end: "2027-06-12", season: "Low season" },
    ],
    program: PROGRAM_CLASSIC,
    freeCall: freeCall("Thailand"),
    venueDetails: {
      title: "La Casa Shambala",
      paragraphs: [
        "La Casa Shambala Community has been open to the public since 2017, located in Koh Phangan, a magical island in the heart of the gulf of Thailand, surrounded by the wilderness, nature and blue ocean. On entering the property, you will find our lush and diverse gardens, ten Bamboo Huts with the choice of being private or shared, accompanied by two outside showers and compost toilets. In the heart of our community is La Casa, providing open and comfortable spaces to study, space to reflect on your journey and enjoy some peaceful moments to yourself or the company and warm smiles of our team and fellow students.",
        "Above this and overlooking the property, we have our open Shala to practise yoga while taking in the views of the surrounding jungle with all it has to offer, the sunrise and all the wonderful noises of nature. In La Casa we also have an inside toilet and shower. A place to share meals with the group and a kitchen to cook. All surrounded by our beloved garden and permaculture projects. La Casa Shambala Community is surrounded by jungle life, filling you with peace, tranquillity and serenity.",
      ],
    },
    accommodation: {
      paragraphs: [
        "La Casa Shambala welcomes you with nature-hugged, tropical and comfortable 2-person Bamboo Huts (equipped with fans), tucked in the lush, beautiful gardens of the property, with ample space for reconnection and reflection.",
        "For any additional requests, please contact our team directly at info@lacasashambala.com",
      ],
    },
    packagesNote: MIXED_ROOMS,
    packages: [
      {
        name: "Course only",
        prices: [
          { label: "Low season", amount: 50000 },
          { label: "High season", amount: 55000 },
        ],
        basis: "Accommodation & food are not included",
        detail: "Food can be added for an extra 5,000 THB",
        image: `${IMG}/kp/room-course.webp`,
      },
      {
        name: "Shared Twin Bamboo Hut",
        prices: [
          { label: "Low season", amount: 60000 },
          { label: "High season", amount: 65000 },
        ],
        basis: "Per person sharing",
        image: `${IMG}/kp/room-twin.webp`,
      },
      {
        name: "Private double bed Bamboo Hut",
        prices: [
          { label: "Low season", amount: 80000 },
          { label: "High season", amount: 90000 },
        ],
        basis: "Private, one person",
        image: `${IMG}/kp/room-private.webp`,
      },
    ],
    packageExtras: ["Course Only options: meal can be added at an additional fee (on course days only)."],
    food: { title: "Food", paragraphs: FOOD_CLASSIC, quote: QUOTE_FEAR },
    inclusions: [
      "17 nights’ accommodation (except for off-site package)",
      "Organic and vegan breakfast, lunch and dinner on class days (arrival day — dinner only, departure day — breakfast only)",
      "Free drinking water",
      "Free Wi-Fi (in common areas)",
      "All course materials",
      "Personal lock and key",
      "Transfer on the day of course commencement (on island)",
      "RYT200 Certification eligible for registration with Yoga Alliance",
      "Support and care from our local manager and team before and after the course",
      "Save 50% on our 50-Hour Online Yin TTC (YACEP course)",
    ],
    scheduleNote: SCHEDULE_NOTE,
    notIncluded: "Visa, flights, excursions, meals on days off (Sundays), transportation on departure, Covid test",
    area: [
      "Where do we start? The small island of Koh Phangan is magic for the senses. Located in the Gulf of Thailand, about 70 kms off the main coast and close to its “big sister” Koh Samui, Koh Phangan is easily one of the most beautiful and wild islands of Thailand.",
      "Although a small area south of the island may be famous worldwide for its Full Moon party, the atmosphere on the rest of the island could not be more different and you will find far more than just picture-perfect beaches. Koh Phangan is a unique place in Thailand, as it does not only welcome its guests with crystal clear waters but also an incredibly beautiful and strong energy. For decades now, it has been one of the country’s top wellness destination and has become one of the world’s leading yoga locations. The Sri Thanu area in particular is a renowned yoga, meditation and wellness hub. The energy is almost palpable. It is in the air.",
      "A health-conscious community goes hand in hand with great food. And Koh Phangan is a healthy food heaven. The Yogic culture being so strong here, it´s no surprise that you will find a vast selection of vegetarian and vegan restaurants. Although what may be a pleasant surprise is the standard of food you will find here along with some of the best traditional Thai food.",
      "Nature is all around you on this wonderful island. Koh Phangan is not an overly developed island, as large proportion of it is a protected National Park. This comes with the opportunity to visit breath-taking landscapes, magical waterfalls, and go on hikes that will never be forgotten. The island is also a great spot to practise water sports in some of the most turquoise and warm waters on our planet. The most magical part of the day comes in the evening, with the Koh Phangan sunset which words or photos cannot do justice to.",
      "La Casa Shambala is strategically placed between the main centres of Thongsala and Srithanu, making them both easily accessible and giving our students the best of both worlds. Although we’re not too far from a variety of shops and positioned on the edge of Sri Thanu where you can find an array of health-conscious restaurants, cafes, as well as holistic treatment opportunities, we are hidden away in a peaceful area of silence and tranquillity.",
    ],
    travel: {
      intro: [],
      legs: [
        {
          title: "From Koh Samui Airport to Koh Phangan",
          lines: [
            "The easiest option is usually Bangrak Pier (Big Buddha), just 10–15 minutes from Koh Samui Airport.",
            "Ferry: Lomprayah or Seatran Discovery, to Thong Sala, Koh Phangan. Journey: 30–35 minutes. Price: around 300–350 THB per person.",
            "Airport transfer: around 150 THB per person by shared transfer.",
          ],
        },
        {
          title: "Other pier options",
          lines: [
            "You can also travel from Pralarn Pier or Nathon Pier. Both are served by Lomprayah.",
            "Pralarn Pier: around 40 minutes from the airport. Nathon Pier: around 50 minutes from the airport.",
            "Ferry: around 30 minutes. Price: around 350 THB per person. Private airport transfer: around 450–700 THB per vehicle.",
          ],
        },
        {
          title: "Returning to Koh Samui Airport",
          lines: [
            "For your return journey, take a ferry from Thong Sala to Koh Samui, then continue by taxi or shared transfer to the airport.",
            "Important: Please check the ferry schedule before booking your flight. Ferry times can change depending on the season and weather conditions.",
          ],
        },
      ],
      outro: [
        "You can book ferry transfers to the island online at Lomprayah (lomprayah.com), Raja (rajaferryport.com) and MarinePassion (facebook.com/Marinepassion1).",
      ],
    },
    testimonials: [1, 2, 3, 4, 5, 6].map((n) => `${VIDEO}/2025/05/La_Casa_Shambala_Thailand_Testimonial-${n}.mp4`),
    usefulTitle: "Useful information",
    useful: [
      "Course Only options: meal can be added at an additional fee (on course days only).",
      "Arrival day schedule: This first day listed on your course dates is the arrival day. On this day we have a tour and our opening ceremony that typically start about 14:30. We strongly recommend everyone arrives before this time. Please also note the only included meal on this day is dinner. Course classes start early the following morning (before any ferries arrive) so you do need to arrive on this first day.",
      "Departure day schedule: The final day listed on your course dates is the departure day. Check out time is 12:00, but you can leave earlier if needed. Please note that the graduation ceremony and official certification is on this day in the morning. However, there are no required classes. Please note the only meal on this day is breakfast.",
      "There are numerous local, fresh and vegan restaurants and café within close proximity of La Casa Shambala.",
      "We can facilitate scooter and bicycle rental for you and provide taxi numbers if you prefer to use taxis. The average price per day for scooter rental is 250 THB and daily bicycle rental costs 150 THB. Taxi prices on the island vary depending on number of passengers and distance. The average price from La Casa Shambala to the pier is around 250 THB (distance of 4 km).",
      "There are several laundry places right across the main road (and many in general all over the island). The cost of having your laundry washed, ironed, folded and smelling lovely on return is approximately 1 USD per kg!",
      "La Casa Shambala community is built on the concept of permaculture. In an effort to conserve plastic and keep our plants healthy, we ask that students use natural shower products and be conscious of the amount of plastic they use on our grounds. We purchase natural, organic soap and shampoo from a local farm that are refilled daily. This is available to use for the duration of the course for a donation of 300 THB. Our land thanks you greatly.",
      "Weather: Thailand’s climate is subtropical, resulting in hot and humid conditions all year-round. April and May are the hottest months of the year (average of 32°C). We recommend that you pack loose and light clothes as it is also quite humid. October to December are the wettest months, with an average temperature of 27°C, it is recommended to take a light rain-proof jacket or a poncho.",
    ],
    restaurants: [
      "Common Grounds, very close to our center. Open for lunch and also serving great coffees, juices, smoothies and pastries and has a pool to take advantage of too!",
      "Pure Food: a popular vegan restaurant with food that looks and tastes amazing!",
      "Sak Restaurant: local Thai food with vegan and vegetarian options just across the street.",
      "Wowness: located on the nearest beach, relaxing and cozy place with good food.",
      "Vegan Organic by Mrs Pong: great spot for vegan Thai food. Mrs Pong runs this place by herself, grows her own produce and cooks great food.",
      "The food courts in Thongsala are perfect for whatever type of craving you may have. So much variety and great tasting food.",
      "Chana Masala: a vegetarian option serving really great Indian food.",
      "L´Alcove bistro: a French restaurant, higher budget but excellent dishes and all about the setting and sunset views. Worth it for a treat!",
    ],
    petsNote: true,
    joinTitle: "Join Us in Thailand",
    joinText: JOIN_TEXT,
  },
  {
    slug: "monchique",
    name: "Monchique",
    place: "Monchique, Portugal",
    country: "Portugal",
    region: "Algarve",
    venue: "Quinta Algarve",
    currency: "EUR",
    accent: "#a1cf69",
    hero: `${IMG}/mq/hero.webp`,
    card: `${IMG}/mq/venue-4.webp`,
    gallery: [`${IMG}/mq/venue-2.webp`, `${IMG}/mq/venue-3.webp`, `${IMG}/mq/venue-5.webp`, `${IMG}/mq/venue-6.webp`, `${IMG}/mq/venue-7.webp`, `${IMG}/mq/venue-1.webp`],
    join: `${IMG}/mq/join.webp`,
    tagline: "Life-changing 200-Hour Yoga Teacher Training at a mountain refuge in the Algarve, Portugal.",
    blurb:
      "Everybody wants to go to Portugal lately! Big spiritual communities are being created in this powerful land and we are so lucky to connect with this amazing venue in Monchique. This area of Monchique is famous for the healing properties of its waters, it’s where you can find the local people going for a swim before each sunset. Portugal provides its visitors with mesmerizing landscapes, turquoise waters and energising sunshine. This country is quickly transforming into a very beautiful destination that has a lot to offer for people in search of deep reconnection with themselves. Come join us on the hilltops of this peaceful village and begin your Yogic path surrounded by nature, community and love.",
    expect: {
      title: "What to expect",
      paragraphs: [
        "Begin your 18 days of yoga teacher training in the hill-topped village of Monchique, in a place filled with life, peace and diversity. Immerse yourself in the teachings of Hatha and Vinyasa yoga, health, meditation and more, while surrounded by the beauty of the mountains and the natural environment. Here you can safely disconnect from the outer world and reconnect with your inner self, while being guided on your journey of self-discovery, exploration and transformation.",
        FAMILY,
      ],
    },
    dates: [
      { start: "2026-11-19", end: "2026-12-06" },
      { start: "2027-02-02", end: "2027-02-19" },
      { start: "2027-03-01", end: "2027-03-18" },
      { start: "2027-03-27", end: "2027-04-13" },
      { start: "2027-04-25", end: "2027-05-12" },
      { start: "2027-05-23", end: "2027-06-09" },
      { start: "2027-09-01", end: "2027-09-18" },
      { start: "2027-09-30", end: "2027-10-17" },
      { start: "2027-10-24", end: "2027-11-10" },
    ],
    program: PROGRAM_DEEPER,
    venueDetails: {
      title: "Monchique, Portugal",
      paragraphs: [
        "The beautiful hill-topped village of Monchique is an ideal escape into quietness, away from the bustling life of cities, yet only an hour away from Faro Airport. The region is famous for its healing thermal waters that are now one of Portugal’s leading drinking water distributors. Our venue is located at walking distance from the village.",
        "Quinta Algarve began as a family project 30 years ago, on a large property with a 19th century restored family home (previously Quinta das Relvinhas), two newer bungalow-style buildings, numerous flower, herbal and fruit gardens, natural swimming pool, sauna, several geodesic domes (indoor & outdoor), outdoor shala, and winter garden conservatory. Each room is spacious, beautifully decorated and shared with one, two or three other students. The rooms have double and single beds (prices vary based on your bed preference, not number of people per room). All rooms have a private en-suite bathroom.",
        "All along the property there are hidden nooks and crannies to find a quiet space for yourself, as well as gathering spaces to connect and share the moments together. The Quinta is a vibrant and cosy place, where you will find a sense of home, familiarity and peace.",
      ],
      address: "Quinta Das Relvinhas, Caminho da Foia, 8550-364, Monchique, Portugal",
    },
    accommodation: {
      paragraphs: [
        "Our spacious and cosy rooms in Monchique offer beautiful views of the surrounding nature, creating a peaceful and nurturing environment for your stay. Rooms are situated across the property, all within easy walking distance of the communal spaces.",
        "For any special requests or assistance, our team will be happy to help — please contact us at info@lacasashambala.com.",
      ],
    },
    packagesNote: MIXED_ROOMS,
    packages: [
      { name: "Single bed in triple room", prices: [{ label: "2027", amount: 1799 }, { label: "Nov–Dec 2026", amount: 1699 }], basis: "Per person", detail: "Ensuite bathroom", image: `${IMG}/mq/room-sb-triple.webp` },
      { name: "Single bed in twin room", prices: [{ label: "2027", amount: 1999 }, { label: "Nov–Dec 2026", amount: 1899 }], basis: "Per person", detail: "Ensuite bathroom", image: `${IMG}/mq/room-sb-twin.webp` },
      { name: "Double bed in triple room", prices: [{ label: "2027", amount: 1849 }, { label: "Nov–Dec 2026", amount: 1799 }], basis: "Per person", detail: "Ensuite bathroom", image: `${IMG}/mq/room-db-triple.webp` },
      { name: "Double bed in twin room", prices: [{ label: "2027", amount: 2049 }, { label: "Nov–Dec 2026", amount: 1999 }], basis: "Per person", detail: "Ensuite bathroom", image: `${IMG}/mq/room-db-twin.webp` },
      { name: "Single Bed in Triple Room — Pool House", prices: [{ label: "2026 & 2027", amount: 1999 }], basis: "Per person", detail: "Pool House with kitchen & fireplace", image: `${IMG}/mq/room-pool-sb.webp` },
      { name: "Double Bed in Triple Room — Pool House", prices: [{ label: "2026 & 2027", amount: 2099 }], basis: "Per person", detail: "Pool House with kitchen & fireplace", image: `${IMG}/mq/room-pool-db.webp` },
      { name: "Private Room with Garden View", prices: [{ label: "2026 & 2027", amount: 2999 }], basis: "One person", detail: "Ensuite bathroom with bathtub (fireplace not available)", image: `${IMG}/mq/room-private.webp` },
    ],
    food: { title: "Plant-Based Food", paragraphs: FOOD_CLASSIC, quote: QUOTE_FEAR },
    inclusions: [
      "RYT200 Certification upon completion",
      "17 nights of comfortable accommodation",
      "Three fresh plant-based meals on class days",
      "Big outdoor swimming pool surrounded by nature",
      "Free pickup from Faro Airport and Train Station on arrival day",
      "30-Hour Pre-TTC (preparatory online course)",
      "Printed course curriculum",
      "All yoga equipment: mats, blocks, bolsters",
      "Continued support and care from our dedicated team and experienced teachers",
      "Free Wi-Fi in common areas",
      "Free drinking water",
      "Access to our student-only online community: The Shambala Sangha",
    ],
    scheduleNote: SCHEDULE_NOTE,
    notIncluded: "Visa, flights, meals on days off (2 days), transportation on departure, covid test, excursions, spa treatments",
    area: [
      "The retreat is situated in the beautiful hill-topped village of Monchique surrounded by mountain forests and is well known for hiking and superb spots for bird watching. Main attractions include the historical city centre with cobblestone streets, marvellous carved stonework buildings and a charming main square. All over the village you can find stores, restaurants and small artisan shops with local and handmade products.",
      "The region of Monchique is picturesque, offering many viewpoints, open spaces and walking trails. The West and South coasts are a 35-minute drive away, where you can explore some of Portugal’s most beautiful beaches like Praia da Rocha or wander around the famous golden cliffs of Ponta de Piedade.",
    ],
    travel: {
      intro: ["The easiest and most affordable way to reach Monchique is by flying into Faro Airport (FAO)."],
      legs: [
        { title: "Free group pick-up", lines: ["We offer a free group pick-up service on arrival day from both Faro Airport and Faro Train Station between 12:00 and 14:00, so you can arrive with ease."] },
        {
          title: "Via Lisbon",
          lines: [
            "Another convenient option is to fly into Lisbon Airport (LIS) and take a train from Lisbon to Faro. There are several departures daily, and the journey takes around 2.5–3 hours.",
            "Once you arrive in Faro, you can join our free pick-up service between 12:00 and 14:00 on arrival day.",
          ],
        },
        {
          title: "Your own transfer",
          lines: [
            "If you prefer to arrange your own transfer, public transport is simple and budget-friendly.",
            "You can take a train or bus from Faro to Portimão (€5–10), followed by a local bus from Portimão to Monchique (€4.60). Local bus providers include ALSA, Rodoviário, and Vamus Algarve.",
          ],
        },
      ],
      outro: ["If you need any guidance while planning your journey, our team is always here to support you: info@lacasashambala.com"],
    },
    testimonials: [1, 4, 5, 3, 2].map((n) => `${VIDEO}/2026/01/La_Casa_Shambala_Monchique_Testimonial-${n}.mp4`),
    usefulTitle: "Useful information",
    useful: [
      "Sheets and towels are changed once mid-retreat.",
      "Laundry is available on-site at an extra cost.",
      "We recommend bringing an extra towel for use at the pool.",
      "The venue is a 5/10 minutes walk from the centre of Monchique.",
      "The main entrance of Quinta is up narrow streets and large cars, or vans might have difficulty reaching it. We ask to give notice if you plan on arriving in a large vehicle, so we can arrange a different access to the property.",
      "The location of Quinta Algarve brings a mild climate throughout the year, but the venue is prepared for weather fluctuations, with in-house fireplaces and gas heaters, and plenty of space outside when the sun is out.",
      "In Monchique, the summers are warm, arid and mostly clear, with average temperatures of 25°C/77°F. Winters are long, windy and partly cloudy, with average temperatures of 10°C/50°F.",
      BIODEGRADABLE,
      "We can organise sound healing journeys during the retreat, based on interest and availability. This is the specialty of the venue owner here, with one of the geodesic domes built especially for acoustics. This is arranged on-site.",
      "Parking for motorhomes/caravans is possible, to arrange please contact info@lacasashambala.com",
      ANTIGEN,
    ],
    petsNote: true,
    joinTitle: "Join Us in Portugal",
    joinText: JOIN_TEXT,
  },
  {
    slug: "cadiz",
    name: "Cádiz",
    place: "Cádiz, Spain",
    country: "Spain",
    region: "Andalucía",
    venue: "Shangri-La",
    currency: "EUR",
    accent: "#e2583b",
    hero: `${IMG}/cd/hero.webp`,
    card: `${IMG}/cd/venue-3.webp`,
    gallery: [`${IMG}/cd/venue-1.webp`, `${IMG}/cd/venue-2.webp`, `${IMG}/cd/venue-4.webp`, `${IMG}/cd/venue-5.webp`, `${IMG}/cd/venue-6.webp`, `${IMG}/cd/venue-7.webp`],
    join: `${IMG}/cd/join.webp`,
    blurb:
      "The South of Spain awaits! Somewhere in between The Alcornocales natural park, turquoise waters of the “Coast of Light” and bustling city of Seville, is the charming farm of Shangri-La, a venue that shares our mission of providing a safe space for spiritual growth and self-discovery all year around. Practice in the crowns of trees, disconnect in the land devoted to personal growth and immerse in the Yogic wisdom shared by our experienced teachers. Join us in this homey & hearty location, ground yourself in the soil of Mother Earth and share the fruits of your transformation, all while snacking on the fruit gifted by the many fruit trees around the property!",
    expect: {
      title: "What to expect",
      paragraphs: [
        "An exciting 18 days of yoga teacher training at the beautiful Shangri-La awaits! This space, situated at the edge of The Alcornocales natural park, is devoted to the search of spirituality, creativity and personal growth. Embark on a journey of truth and acceptance while deepening your knowledge and practice of Hatha and Vinyasa yoga, pranayama, meditation, health and more. Find peace in letting go and reconnect with your inner self.",
        FAMILY,
      ],
    },
    dates: [
      { start: "2026-12-03", end: "2026-12-20", note: "Save €300" },
      { start: "2027-02-18", end: "2027-03-07", season: "Low season" },
      { start: "2027-03-16", end: "2027-04-02", season: "Low season" },
      { start: "2027-04-19", end: "2027-05-06", season: "Low season" },
      { start: "2027-05-17", end: "2027-06-03", season: "Low season" },
      { start: "2027-06-17", end: "2027-07-04", season: "Low season" },
      { start: "2027-07-12", end: "2027-07-29", season: "High season" },
      { start: "2027-08-06", end: "2027-08-23", season: "High season" },
      { start: "2027-09-06", end: "2027-09-23", season: "Low season" },
      { start: "2027-11-15", end: "2027-12-02", season: "Low season" },
    ],
    program: PROGRAM_CLASSIC,
    venueDetails: {
      title: "Shangri-La, Cádiz, Spain",
      paragraphs: [
        "Somewhere in between The Alcornocales natural park, turquoise waters of the “Coast of Light” and bustling city of Seville, is the charming farm of Shangri-La, inspired by the novel “Lost Horizons”, with a mission to provide a safe space for spiritual growth and self-discovery all year around. The venue offers four single private ensuite bedrooms, one double private ensuite bedroom, five twin ensuite bedrooms (2 person sharing) and one double private bedroom with a shared bathroom.",
        "The design of this venue incorporates a lot of wooden tones, which not only makes it a part of nature, but also brings a warm, homey and cosy feel to the space, creating a place of comfort and safety. It holds two shalas, a simple yet sophisticated indoor space for silent practice (with A/C) and an outdoor open-air deck nestled in the crowns of many trees. All around the property there are comfortable spaces in nature where you can reconnect with yourself and the Mother Earth or connect with others and share the fruits of your growth and transformation.",
      ],
      address: "Shangri-La, El Berrueco (between Chiclana and Medina Sidonia), Cádiz",
      phone: "672 62 45 15",
      mapUrl: "https://maps.app.goo.gl/PX9yfQw5W7v5cQhN7",
    },
    accommodation: {
      paragraphs: [
        "This venue provides modern and neutral rooms, with wooden tones and homey feel. Basic yet comfortable.",
        "For any additional requests, please contact our team directly at info@lacasashambala.com",
      ],
    },
    packagesNote: MIXED_ROOMS,
    packages: [
      { name: "Shared Twin Room, Shared Bathroom", prices: [{ label: "Low season", amount: 1499 }, { label: "High season", amount: 1599 }], basis: "Per person", image: `${IMG}/cd/room-twin-shared.webp` },
      { name: "Triple Room, Ensuite Bathroom", prices: [{ label: "Low season", amount: 1599 }, { label: "High season", amount: 1699 }], basis: "Per person sharing", image: `${IMG}/cd/room-triple.webp` },
      { name: "Shared Twin Room, Ensuite Bathroom", prices: [{ label: "Low season", amount: 1699 }, { label: "High season", amount: 1799 }], basis: "Per person sharing", image: `${IMG}/cd/room-twin-ensuite.webp` },
      { name: "Private Single (bed size), Ensuite Bathroom", prices: [{ label: "Low season", amount: 2199 }, { label: "High season", amount: 2299 }], basis: "One person", image: `${IMG}/cd/room-single.webp` },
      { name: "Private Double (bed size), Ensuite Bathroom", prices: [{ label: "Low season", amount: 2299 }, { label: "High season", amount: 2399 }], basis: "One person, private room", image: `${IMG}/cd/room-double.webp` },
      { name: "Private Double (bed size), Ensuite Bathroom — for two", prices: [{ label: "Low season", amount: 3399 }, { label: "High season", amount: 3499 }], basis: "Two people, private room", image: `${IMG}/cd/room-double-two.webp` },
    ],
    food: { title: "Food", paragraphs: FOOD_CLASSIC, quote: QUOTE_FEAR },
    inclusions: [
      "17 nights’ accommodation",
      "Fresh vegan breakfast, lunch and dinner on class days (arrival day — dinner only, departure day — breakfast only)",
      "Free drinking water",
      "Free Wi-Fi",
      "Free pick-up from Jerez de la Frontera airport / Cádiz train station on the day of course commencement",
      "RYT200 Certification upon completion with eligibility to registration as a Yoga Alliance professional",
      "All course materials as well as use of all required yoga equipment",
      "Support and care from our dedicated team of experienced professionals before, during and even after the course",
      "Many new friendships and connections",
      "Save 50% on our 50-Hour Online Yin TTC (YACEP course)",
    ],
    scheduleNote: SCHEDULE_NOTE,
    notIncluded: "Visa, flights, excursions, spa treatments, meals on days off (2 days), transportation on departure, covid test.",
    area: [
      "The remote location of our venue offers peacefulness and stillness, allowing the creation of true connection with nature during the training. The nature of the Cádiz region can be appreciated by walking down the many country roads around the area or joining the hiking trails. It truly is a place, among beautiful olive trees, where one can fully unwind, disconnect from the external world and reconnect with their inner self.",
      "Shangri-La is situated in between the towns of Chiclana and Medina Sidonia, in El Berrueco (approx. 12 mins drive to each one). These towns are the closest places to the venue where you can find numerous supermarkets, many restaurants and some tourist attractions. The venue is a 35 mins drive away from the closest airport in Jerez de la Frontera and 30 mins drive away from Cádiz town.",
      "A 25 mins drive away is the famous “Coast of Light”, a stretch of sandy white beaches with glorious sunlight shining down all year around, reflected in the breath-taking turquoise waters of the Atlantic Ocean. There, you can spend the day sunbathing, shopping and dining with incredible ocean-views.",
    ],
    travel: {
      intro: [
        "The best way to reach Shangri-La is by flying into Seville Airport (SVQ) or arriving at Cádiz train station.",
        "We offer a free pick-up service from both locations on the arrival day. Pickups are scheduled according to students’ arrival times and are available until 12:30 p.m.",
        "If you prefer to arrive on your own, please make sure to reach Shangri-La before 3:30 p.m., as this is when the course officially begins.",
      ],
      legs: [
        { title: "By taxi", lines: ["From Jerez de la Frontera Airport (€50–70)", "From Cádiz train station (€35–50)", "From Seville Airport (€180–200)"] },
        {
          title: "Bus and taxi (cheapest)",
          lines: [
            "From Jerez de la Frontera Airport: take a bus from the airport to Medina (€3–4), then a taxi from Medina to Shangri-La (€30–40).",
            "From Cádiz train station: take the M-020 bus from Cádiz Plaza de España to Chiclana de la Frontera (Los Esteros) (€3–4), then a taxi directly to Shangri-La (€15–20).",
          ],
        },
      ],
      outro: ["Nearby airports also include Málaga, Jerez de la Frontera, and Seville, which may offer more international flight options."],
    },
    testimonials: [4, 3, 6, 1].map((n) => `${VIDEO}/2025/05/La_Casa_Shambala_Cadiz_Testimonial-${n}.mp4`).concat(`${VIDEO}/2026/01/La_Casa_Shambala_Cadiz_Testimonial-9.mp4`),
    usefulTitle: "Q&A",
    useful: [
      "During the training you will be able to wash just one load in the 18 days. The service costs 2€.",
      "Additional nights at the property are not possible.",
      "There is a kitchen students can use on days off.",
      "There is no A/C in rooms.",
      "Sheets and towels are changed once mid-retreat.",
      "Wi-Fi is provided free of charge, but please keep in mind that due to the remote location of the venue the service might not always be reliable.",
      "In Cádiz, the summers are warm, humid, arid and mostly clear, with average temperatures of 27°C/80°F. Winters can be wet, cool and partly cloudy, but still dry, with average temperatures of 17°C/63°F.",
      BIODEGRADABLE,
      "Due to the venue’s remote location, we recommend bringing any necessities with you.",
      ANTIGEN,
      "Shared bathrooms consist of 2 showers and 2 toilets.",
    ],
    petsNote: true,
    joinTitle: "Join Us in Cádiz",
    joinText: JOIN_TEXT,
  },
  {
    slug: "ibiza",
    name: "Ibiza",
    place: "Ibiza, Spain",
    country: "Spain",
    region: "Balearic Islands",
    venue: "La Curandera",
    currency: "EUR",
    accent: "#6ec1e4",
    hero: `${IMG}/ib/hero.webp`,
    card: `${IMG}/ib/venue-1.webp`,
    gallery: [`${IMG}/ib/venue-2.webp`, `${IMG}/ib/venue-3.webp`, `${IMG}/ib/venue-4.webp`, `${IMG}/ib/venue-5.webp`, `${IMG}/ib/venue-6.webp`, `${IMG}/ib/venue-8.webp`],
    join: `${IMG}/ib/venue-7.webp`,
    greeting: "Hola!",
    blurb:
      "Hola! Welcome to the most magical yin-yang island in the Mediterranean Sea. On the one hand it’s famous for its nightlife, but on the other, it’s growing in popularity for its quiet villages, yoga retreats, and white sandy beaches. Perfectly located in the heart of Salinas, Ibiza’s most energy-rich location, our boutique space offers ample space, privacy and a beauty needed for a deep transformation. Join us for a life-changing experience in our new home in Ibiza just a few steps from the beach.",
    expect: {
      title: "Welcome to la Isla de Ibiza",
      paragraphs: [
        "Ibiza has a reputation for being lively, but anyone who has spent real time here knows there’s something much deeper going on. This island holds a quiet kind of magic… an energy people have been drawn to for thousands of years. From ancient Phoenician worship of the goddess Tanit, to the island’s long history of free spirits and seekers, Ibiza has always been a place for transformation.",
        "On the southern side of the island, away from the crowds, a conscious community has manifested: yogis, healers, artists, and people who want to live with a little more presence. It’s one of the reasons Ibiza is fast becoming a global hub for yoga, wellness, and mindful living.",
        "During our 18-day Yoga Teacher Training on this UNESCO World Heritage island, you’ll get to tap into that energy yourself. Think Mediterranean sunshine, long white sandy beaches, grounding nature, and a slower more intentional rhythm of life. It’s the perfect backdrop to unplug from routine, reconnect with yourself, and dive into your practice.",
        "Our peaceful venue gives you the space to focus fully on your journey. With the support of experienced teachers, you’ll explore perspective-shifting philosophy, meet like-minded people, and develop confidence on the mat and beyond it. By the end, you’ll graduate as a Yoga Alliance certified yoga teacher, deeply connected to your purpose.",
      ],
    },
    dates: [
      { start: "2026-11-30", end: "2026-12-17", note: "Save €200" },
      { start: "2027-01-14", end: "2027-01-31", season: "Low season" },
      { start: "2027-02-06", end: "2027-02-23", season: "High season" },
      { start: "2027-11-01", end: "2027-11-18", season: "High season" },
      { start: "2027-11-30", end: "2027-12-17", season: "High season" },
    ],
    program: [
      "Have you been feeling that pull toward something deeper? Or that little nudge to begin a more meaningful journey inwards? Our 200-Hour Yoga Teacher Training course is a beautiful first step in that direction. Our program is special not just because of the curriculum or the practices, but because of the love and intention our entire team pours into every aspect of it.",
      "Our foundation is traditional Hatha Yoga. As you’ll learn on the course, Hatha is so much more than the physical postures we learn at yoga studios… It’s a philosophy for approaching life. The poses are just one of the eight limbs of this philosophy. We’ll guide you through understanding how to weave Hatha’s gentle, spiritual approach into your everyday life, helping you navigate both the inner world and the busy modern one we all live in.",
      "You’ll also get to dive into Vinyasa: a more modern style that evolved from the Hatha asana practice. Vinyasa is all about syncing breath and movement, creating a flowing meditation where every inhale and exhale has its place. No two Vinyasa classes are ever the same, and we’ll teach you how to sequence your own beautiful flows that reflect your unique teaching style.",
      "And because a great yoga teacher understands the body from the inside out, we also teach anatomy from both a traditional biological perspective and through the lens of yogic philosophy — helping you understand why yoga makes us feel so good on a scientific level.",
    ],
    venueDetails: {
      title: "La Curandera, Ibiza, Spain",
      paragraphs: [
        "La Curandera, which translates to “the healer”, honestly feels like the perfect name for this place. Just a short two minute walk to a white-sandy beach, in the heart of Salinas, our boutique retreat space has a quiet magic to it. It’s surrounded by the protected Salinas Natural Park, where the air smells like the sea and pine, and the pace of life instinctively slows down. Flamingos glide over the salt flats at sunrise, the beaches are soft and wild, and everything around you whispers: exhale… you’re safe here.",
        "And yet, you’re still so close to the soul of the island. Just 8 km away is Dalt Vila, Ibiza’s Old Town: a romantic labyrinth of cobblestone streets, ancient stone walls, and warm golden lights that make you feel like you’ve stepped into another century. On your days off you can hike through the nature reserve, wander to Salinas or Es Cavallet beach, watch birds dancing over the salt flats, or even pop over to Formentera for crystal-clear waters.",
      ],
      address: "Ctra. Sa Canal de Ses Salines, Km 5, 07818 Sant Jordi de ses Salines",
    },
    accommodation: {
      paragraphs: [
        "Our Ibiza venue offers a selection of beautifully designed rooms: from a private queen room to twin and triple options.",
        "Each room has an ensuite bathroom, air-conditioning, and its own unique artistic touch from a local Ibiza creator. Quiet, comfortable, and perfect for unwinding after a day of teacher training.",
        "For special requests or questions, please email us at info@lacasashambala.com.",
      ],
    },
    packagesNote:
      "Our shared rooms and dorms are mixed gender (though mostly all female). If you’d prefer a single-sex room, please request it when booking. We’ll do our best to accommodate you and ensure everyone feels welcome and at ease.",
    packages: [
      { name: "Course Only | No Room", prices: [{ label: "Low season", amount: 1399 }, { label: "High season", amount: 1599 }], basis: "Per person", image: `${IMG}/ib/room-course.webp` },
      { name: "Shared Triple Room", prices: [{ label: "Low season", amount: 1699 }, { label: "High season", amount: 1899 }], basis: "Per person", image: `${IMG}/ib/room-triple.webp` },
      { name: "Shared Twin Room", prices: [{ label: "Low season", amount: 1899 }, { label: "High season", amount: 2099 }], basis: "Per person", image: `${IMG}/ib/room-twin.webp` },
      { name: "Shared Twin Room with Patio", prices: [{ label: "Low season", amount: 1949 }, { label: "High season", amount: 2149 }], basis: "Per person", image: `${IMG}/ib/room-patio.webp` },
      { name: "Shared Twin Room with Terrace", prices: [{ label: "Low season", amount: 1999 }, { label: "High season", amount: 2199 }], basis: "Per person", image: `${IMG}/ib/room-terrace.webp` },
      { name: "Shared Twin Room with Balcony", prices: [{ label: "Low season", amount: 2099 }, { label: "High season", amount: 2299 }], basis: "Per person", image: `${IMG}/ib/room-balcony.webp` },
      { name: "Private Queen Room with Balcony", prices: [{ label: "Low season", amount: 2999 }, { label: "High season", amount: 3199 }], basis: "Per person", image: `${IMG}/ib/room-queen.webp` },
    ],
    food: { title: "Food", paragraphs: FOOD_VEGAN, quote: QUOTE_OTHER_SIDE },
    inclusions: [
      "RYT200 Certification upon completion with eligibility to register as a Yoga Alliance professional",
      "17 nights of accommodation in comfort",
      "Three fresh vegan meals on class days",
      "The venue has a beautiful pool that curves around the venue for your convenience",
      "Free pick-up from Ibiza Airport between 12:00 and 14:00",
      "High quality printed course manual (and digital version upon request)",
      "30-Hour Pre-TTC (preparatory course) suggested to complete before arrival",
      "Access to our exclusive student-only community: The Shambala Sangha",
      "Free Wi-Fi",
      "Unwavering support and care from our dedicated team and experienced professionals, before, during and after the course",
      "Many new life-time friendships and connections",
      "Save 50% on our 50-Hour Online Yin TTC (YACEP course)",
    ],
    scheduleNote: SCHEDULE_NOTE,
    notIncluded: "Visa, flights, meals on days off (2 days), transportation on departure, covid test, excursions, spa treatments",
    area: [
      "La Curandera is a hidden treasure in one of Ibiza’s most iconic and naturally stunning areas – the protected Salinas Natural Park. This southern corner of the island is known for its raw beauty with long stretches of white-sand beaches, turquoise waters, pine forests, and the famous Ibiza salt flats where flamingos gather gracefully at sunrise. And with 300 sunny days per year, you can’t go wrong in Ibiza. Thanks to its Mediterranean climate, even the winters are mild and warm.",
      "From our venue, you’re just a short 50 meter walk from Salinas Beach and Es Cavallet: two of Ibiza’s most celebrated beaches! And, just a 15-minute drive away lies the island’s cultural heart: Dalt Vila or Ibiza’s Old Town. Complete with cobblestone streets, fortress walls, charming cafés, and warm Mediterranean soul. On your days off, you can hike through the natural reserve, explore hidden coastal paths, enjoy a lazy beach day, go birdwatching by the salt flats, or even hop on a ferry to Formentera for crystal-clear waters.",
    ],
    travel: {
      intro: ["Getting to Ibiza is simple as the island is easily accessible from most major European cities, with frequent flights year-round."],
      legs: [
        {
          title: "Closest airport: Ibiza International Airport (IBZ)",
          lines: [
            "This is the only airport on the island, located just 10–15 minutes from Ses Salines and our venue, La Curandera. Most students fly directly into Ibiza, as many airlines offer affordable flights from mainland Spain and the rest of Europe.",
          ],
        },
        { title: "Taxi", lines: ["The fastest and easiest option. Taxis are readily available at the airport and cost approximately €20–30 depending on the time of day."] },
        { title: "Free pickup", lines: ["La Casa Shambala offers a free pickup service from IBZ airport on arrival day between 12:00 and 14:00. These details will be taken once you complete the logistics form."] },
      ],
      outro: [],
    },
    testimonials: [],
    usefulTitle: "Useful information",
    useful: [],
    petsNote: false,
    joinTitle: "Join Us in Ibiza",
    joinText: JOIN_TEXT,
  },
  {
    slug: "arafo",
    name: "Arafo, Tenerife",
    place: "Arafo, Tenerife, Spain",
    country: "Spain",
    region: "Canary Islands",
    venue: "Finca Manantial De Tara",
    currency: "EUR",
    accent: "#94bd2c",
    hero: `${IMG}/af/hero.webp`,
    card: `${IMG}/af/card.webp`,
    gallery: [`${IMG}/af/venue-1.webp`, `${IMG}/af/venue-2.webp`, `${IMG}/af/venue-3.webp`, `${IMG}/af/venue-5.webp`, `${IMG}/af/venue-6.webp`, `${IMG}/af/venue-7.webp`],
    join: `${IMG}/af/venue-4.webp`,
    blurb:
      "The perfect all-year-round destination! Nestled right between the high mountain peaks and crystal waters of the Atlantic Ocean, our venue – Finca Manantial De Tara, or “Spring of Tara”, is a permaculture farm created with the intention of developing a sustainable place truly aligned with nature and filled with life, peace and diversity. It is ideally equipped to provide its guests with a scenic escape into quietness, regeneration and peace, with uplifting sunshine offering its energy 365 days each year. If you’re looking for a space perfect for creation, growth and transformation, Tenerife is waiting for you!",
    expect: {
      title: "What to expect",
      paragraphs: [
        "Begin your 18 days of yoga teacher training in Tenerife, a place surrounded by the ocean and filled with life, peace and diversity. Immerse yourself in the teachings of Hatha and Vinyasa yoga, health, meditation and more, while surrounded by the beauty of sunny mountain tops, calm waters and the natural environment. Here you can safely disconnect from the outer world and reconnect with your inner self, while being guided on your journey of self-discovery, exploration and transformation.",
        FAMILY,
      ],
    },
    dates: [
      { start: "2027-01-10", end: "2027-01-27", season: "Low season" },
      { start: "2027-02-14", end: "2027-03-03", season: "Low season" },
      { start: "2027-04-01", end: "2027-04-18", season: "Low season" },
      { start: "2027-05-29", end: "2027-06-15", season: "Low season" },
      { start: "2027-06-29", end: "2027-07-16", season: "High season" },
      { start: "2027-07-24", end: "2027-08-10", season: "High season" },
      { start: "2027-09-13", end: "2027-09-30", season: "High season" },
      { start: "2027-11-07", end: "2027-11-24", season: "Low season" },
      { start: "2027-12-05", end: "2027-12-22", season: "Low season" },
    ],
    program: PROGRAM_DEEPER,
    freeCall: freeCall("Tenerife"),
    venueDetails: {
      title: "Finca Manantial De Tara, Tenerife",
      paragraphs: [
        "Located in the south-eastern part of Tenerife, in the region of Arafo, Finca Manantial De Tara is nestled right between the high mountain peaks and crystal waters that surround the island. Our venue, referred to as the “Spring of Tara”, is ideally equipped to provide its guests with a scenic escape into quietness, regeneration and peace. Away from the bustling life of cities, yet only 30 minutes away from the famous Santa Cruz de Tenerife, Finca Manantial De Tara was created with the intention of developing a sustainable place truly aligned with nature. The design of the venue follows the principles of Feng-Shui, distributing its spaces based on their uses and the energy of the element present, be it fire, air, water or earth.",
        "Finca Manantial De Tara is a permaculture farm, consisting of many flower, herbal, vegetable and fruit gardens, various common areas, outdoor decking and an indoor shala and cave buildings including a cave meditation space. The accommodation is in yurts (shared bathroom), modern studios (en-suite) and a cave room (en-suite). All accommodation options are shared between 3 people.",
        "All around the property there are nature-hugged nooks and spaces for a quiet moment for yourself, as well as gathering spaces to connect and share the moments together. This venue is a naturally vibrant and cosy place, where you will find a sense of belonging, acceptance and peace.",
      ],
      address: "Finca Manantial De Tara (Asociacion Manantial de Tara), Camino El Portugues, Arafo, Tenerife, Spain",
    },
    accommodation: {
      paragraphs: ["For any additional requests, please contact our team directly at info@lacasashambala.com"],
      rooms: [
        {
          title: "Yurt",
          body: "A different and original experience in nature without the sacrifice of comfort. Circular tents of Mongolian origin, each equipped with 3 single beds, heating for colder days and A/C for the summer. There are 3 yurts in total which share an outdoor bathroom (5 showers, 6 toilets and 1 compost toilet).",
        },
        {
          title: "Studio",
          body: "Immerse yourself in the natural environment by relaxing on a terrace of your comfy and modern studio. Each studio has 3 single beds, a fan and an en-suite bathroom. These units welcome their guests with a bright and airy space and breath-taking views. There are four studios, three of which have kitchens.",
        },
        {
          title: "Cave",
          body: "Enjoy a unique experience in this cave room, where silence, tranquillity and privacy reign. It has a pleasant temperature all year around and no mobile coverage, meaning pure energy and no electromagnetic pollution. This room features 2 single beds and an en-suite bathroom with a hydromassage shower.",
        },
      ],
    },
    packagesNote: MIXED_ROOMS,
    packages: [
      { name: "Shared yurt with shared bathroom", prices: [{ label: "Low season", amount: 1599 }, { label: "High season", amount: 1699 }], basis: "Per person sharing", image: `${IMG}/af/room-yurt.webp` },
      { name: "Superior Shared Studio with Private Kitchen", prices: [{ label: "Low season", amount: 1899 }, { label: "High season", amount: 1999 }], basis: "Per person sharing", image: `${IMG}/af/room-studio.webp` },
      { name: "Private Cave Room with Ensuite shower", prices: [{ label: "Low season", amount: 2599 }, { label: "High season", amount: 2699 }], basis: "Single occupancy", image: `${IMG}/af/room-cave.webp` },
    ],
    food: { title: "Food", paragraphs: FOOD_CLASSIC, quote: QUOTE_FEAR },
    inclusions: [
      "17 nights’ accommodation",
      "Fresh vegan breakfast, lunch and dinner on class days (arrival day — dinner only, departure day — breakfast only)",
      "Free drinking water",
      "Free Wi-Fi",
      "Free pickup service from TFS and TFN on arrival day between 12:00 and 14:00",
      "RYT200 Certification upon completion with eligibility to registration as a Yoga Alliance professional",
      "All course materials as well as use of all required yoga equipment",
      "Support and care from our dedicated team of experienced professionals before, during and even after the course",
      "Many new friendships and connections",
      "Save 50% on our 50-Hour Online Yin TTC (YACEP course)",
    ],
    scheduleNote: SCHEDULE_NOTE,
    notIncluded: "Visa, flights, excursions, spa treatments, meals on days off (2 days), transportation on departure, covid test.",
    area: [
      "Tenerife, the largest of the Canary Islands, is known for its volcanic origins and Mount Teide, a 3718 meters high active volcano. This mountain has the highest elevation point across the entire Atlantic Ocean, bringing interest and beauty to this little charming island. Although having a perimeter of only 358 km, Tenerife has been starred as the island of a thousand experiences many times, providing the background for attractions of all types, from sea ventures, mountain trekking, flying stunts and more.",
      "The retreat venue is situated in the south-eastern region of Arafo, a picturesque mountain village with an agricultural landscape overlooking the sea. The village contains white and clean buildings and is brimful with flowers, grape vines and fruit orchards. It also has supermarkets, various stores, restaurants and entertainment. The locals here cultivate fruit, vegetables and wine, which can be spotted among the terrace fields and tasted at the various markets. Arafo is also known as the “musical town”, hosting many musicians who continue the musical and cultural traditions of this village.",
      "Finca Manantial De Tara is a 30-minute walk from the centre of Arafo.",
    ],
    travel: {
      intro: ["We offer free airport pickup on arrival day from two locations in Tenerife: Tenerife Norte Airport (TFN), and Tenerife South Airport (TFS)."],
      legs: [
        { title: "Free airport pickup", lines: ["Airport pickups are between 12:00 and 14:00 on arrival day.", "Exact pickup times and meeting points will be shared closer to the start of the training."] },
        {
          title: "Public transport",
          lines: [
            "If you prefer to arrange your own transfer, the most cost-efficient option is by public transport.",
            "From Tenerife Norte Airport, take bus No. 20 to Intercambiador Santa Cruz, then bus No. 128 to Luis Otazo Marrero. From there, it’s a 13-minute walk to the venue.",
          ],
        },
      ],
      outro: [],
    },
    testimonials: [4, 2, 1, 3].map((n) => `${VIDEO}/2026/01/La_Casa_Shambala_Arafo_Testimonial-${n}.mp4`),
    usefulTitle: "Useful information",
    useful: [
      "Sheets and towels are changed once mid-retreat.",
      "Laundry is available on-site at an extra cost of 10€.",
      "The venue is a 30-minute walk from the centre of Arafo.",
      "In Arafo, the summers are comfortable, arid and mostly clear, with average temperatures of 28°C/82°F. Winters are long, cool and dry, with average temperatures of 17°C/62°F.",
      BIODEGRADABLE,
      "Since the venue is located outside of the village, we recommend bringing any necessities with you.",
      "The closest beach is in El Socorro, which is a 15-minute drive from Finca Manantial De Tara.",
      ANTIGEN,
    ],
    petsNote: true,
    joinTitle: "Join Us in Tenerife",
    joinText: JOIN_TEXT,
  },
  {
    slug: "la-finca",
    name: "La Finca, Tenerife",
    place: "La Finca, Tenerife, Spain",
    country: "Spain",
    region: "Canary Islands",
    venue: "La Finca",
    currency: "EUR",
    accent: "#876ccf",
    hero: `${IMG}/lf/hero.webp`,
    card: `${IMG}/lf/venue-9.webp`,
    gallery: [`${IMG}/lf/venue-3.webp`, `${IMG}/lf/venue-4.webp`, `${IMG}/lf/venue-6.webp`, `${IMG}/lf/venue-7.webp`, `${IMG}/lf/venue-8.webp`, `${IMG}/lf/venue-2.webp`],
    join: `${IMG}/lf/venue-5.webp`,
    blurb:
      "Between the two powerful forces of the Atlantic Ocean in front of you, and the volcanic mountains rising behind you, sits La Finca: a beautifully restored Canarian farmhouse full of character and soul. Just below our venue, you’ll see the inspiring Barranco de Hérguez, a protected natural ravine that shapes the land, the light, and the feeling of this entire area. This part of Tenerife is a bit different: it’s quieter, more raw, and less touched by human hands.",
    expect: {
      title: "Welcome to La Finca",
      paragraphs: [
        "Between the two powerful forces of the Atlantic Ocean in front of you, and the volcanic mountains rising behind you, sits La Finca: a beautifully restored Canarian farmhouse full of character and soul.",
        "Just below our venue, you’ll see the inspiring Barranco de Hérguez, a protected natural ravine that shapes the land, the light, and the feeling of this entire area. It forms part of Tenerife’s volcanic valleys that flow into the ocean.",
        "This part of Tenerife is a bit different: it’s quieter, more raw, and less touched by human hands. At La Finca, we’ve created the room to breathe, space to think, and time to tune in… without the noise of the island’s more touristy regions.",
        "Our farmhouse yoga center is not overly polished, but that’s exactly the point. The space feels lived in and organic. You’ll find hidden corners, shaded terraces, and winding pathways that invite you to settle in and make the place your own.",
        "During your 18-day Yoga Teacher Training at La Finca, you’ll share the space with an intimate group of up to 18 students. So, whether you’re meditating in the yoga shala, doing sun salutation on the rooftop terrace, or unwinding by the pool, we hope that La Finca facilitates an environment of deep reflection and learning.",
      ],
    },
    dates: [
      { start: "2026-11-23", end: "2026-12-10" },
      { start: "2027-01-04", end: "2027-01-21", season: "Low season" },
      { start: "2027-01-28", end: "2027-02-14", season: "Low season" },
      { start: "2027-03-07", end: "2027-03-24", season: "Low season" },
      { start: "2027-05-03", end: "2027-05-20", season: "Low season" },
      { start: "2027-06-07", end: "2027-06-24", season: "Low season" },
      { start: "2027-07-10", end: "2027-07-27", season: "High season" },
      { start: "2027-08-02", end: "2027-08-19", season: "High season" },
      { start: "2027-08-26", end: "2027-09-12", season: "High season" },
      { start: "2027-10-06", end: "2027-10-23", season: "Low season" },
      { start: "2027-11-21", end: "2027-12-08", season: "Low season" },
    ],
    program: [
      "If you have been feeling a pull toward a deeper meaning, purpose and impact, then our 200-Hour Yoga Teacher Training course is a beautiful first step in that direction. Our program is designed with love and intention and is now in its 8th evolution since 2018.",
      "Our foundation is traditional Hatha Yoga. Hatha Yoga is so much more than the physical exercises you might learn at yoga studios. It’s part of a much more profound philosophy for approaching life. The physical poses, or asanas, are just one of the eight limbs of Patanjali’s Yoga Sutras.",
      "During your 18-day in-person yoga teacher training, we’ll dive deep into all the aspects of Hatha Yoga: from its transformative philosophy to the physical practice, as well as the anatomy and teaching methodology. We’ll guide you step-by-step so you can not only have an embodied experience, but also teach this life-changing science to your students.",
      "We’ll also dive into Vinyasa: a more modern style that evolved from Hatha Yoga. Vinyasa is all about syncing breath and movement, creating a flowing meditation where every inhale and exhale creates a flow state. No two Vinyasa classes are ever the same, so we’ll teach you how to sequence your own beautiful flows that reflect your unique teaching style.",
    ],
    freeCall: freeCall("Tenerife"),
    venueDetails: {
      title: "Venue details",
      paragraphs: [
        "La Finca takes its name from El Fuente de Luisa Pérez, an ancient well that still exists behind the property: a natural source of water and a place of replenishment. It feels poetic that a place named for water has become a space where people come to restore their awareness and connection. The land holds its own memory, and rather than reshaping it, everything here has been designed to work in harmony with what already exists.",
        "For much of the 20th century, La Finca was the heart of a local farming collective for sharing, collaboration and community. The gardens, which are still rich with medicinal plants, were created by the farmer’s wife, who worked with the land and taught young girls how to read and sew. That sense of care, learning, and shared experience can still be felt in the space.",
        "Today, La Finca welcomes an intimate group of up to 18 students, creating an environment that feels both personal and spacious. Accommodation ranges from private lofts to shared rooms, all with ensuite bathrooms and views across the surrounding landscape. A yoga shala, pool, hot tub, and wood-fired sauna are thoughtfully integrated into the property, but always secondary to the experience itself. This is not a place designed to distract or impress, but one that supports you to slow down, settle in, and fully arrive.",
      ],
      address: "TF-28, 2, 38570 Fasnia, Santa Cruz de Tenerife, Spain",
    },
    accommodation: {
      paragraphs: [
        "The restored farmhouse has a charming Canarian feel with all the comforts you might need. It has beautiful stone walls, high ceilings, and open, airy living spaces.",
        "Your choices range from a Private Loft Suite with a double bed and an ensuite bathroom, to a range of shared options depending on your preference. Shared rooms include twin, triple, and quad configurations, with both double and single bed options. All rooms include ensuite bathrooms.",
        "Whatever you choose, we hope you feel at home. For special requests or questions, please email us at info@lacasashambala.com.",
      ],
    },
    packagesNote:
      "Our shared rooms and dorms are mixed gender (though mostly all female). If you’d prefer a single-sex room, please request it when booking. We’ll do our best to accommodate you and ensure everyone feels welcome and at ease.",
    packages: [
      { name: "Private Loft Suite | Double Bed | Ensuite Bathroom", prices: [{ label: "Low season", amount: 2999 }, { label: "High season", amount: 3099 }], basis: "Entire room", image: `${IMG}/lf/room-loft.webp` },
      { name: "Shared Quint | Ensuite Bathroom", prices: [{ label: "Low season", amount: 1499 }, { label: "High season", amount: 1599 }], basis: "Per person", image: `${IMG}/lf/room-quint.webp` },
      { name: "Shared Quad with Balcony | Ensuite Bathroom", prices: [{ label: "Low season", amount: 1699 }, { label: "High season", amount: 1799 }], basis: "Per person", image: `${IMG}/lf/room-quad-balcony.webp` },
      { name: "Shared Quad | Ensuite Bathroom", prices: [{ label: "Low season", amount: 1599 }, { label: "High season", amount: 1699 }], basis: "Per person", image: `${IMG}/lf/room-quad.webp` },
    ],
    food: {
      title: "Plant-Based Meals",
      paragraphs: [
        "We will be nourishing you with a healthy vegan menu throughout the training. Our meals are designed to support your physical, mental, and spiritual well-being. Our cooking styles are aligned with yogic principles like purity (sattva), non-violence (ahimsa), and balanced living.",
        "Our kitchen blends Ayurvedic and macrobiotic influences, offering fresh fruits, vegetables, whole grains, legumes, nuts, and seeds in a mix of raw and cooked dishes. Every meal is thoughtfully prepared to give you the nutrients you need during training, helping you feel clear, energised, and grounded.",
        "You’ll enjoy three delicious meals a day (except on days off), all made with locally sourced ingredients and lots of love to support gentle detoxification and deeper self-connection throughout your YTTC.",
        "Do you have allergies or special dietary needs? Just let us know. We’re happy to create the perfect menu for you.",
      ],
      quote: QUOTE_OTHER_SIDE,
    },
    inclusions: [
      "RYT200 Certification upon completion, with eligibility to register as a Yoga Alliance professional",
      "17 nights of accommodation in comfort",
      "Three fresh vegan meals on class days",
      "180-degree sea view in front, and mountains behind",
      "The venue has a fresh pool that sits in the garden terrace",
      "Free pick-up from Tenerife South Airport between 12:00 and 14:00",
      "High-quality printed course manual (and digital version upon request)",
      "30-Hour Pre-TTC (preparatory course) suggested to complete before arrival",
      "Access to our exclusive student-only community: The Shambala Sangha",
      "Free Wi-Fi",
      "Unwavering support and care from our dedicated team and experienced professionals, before, during and after the course",
      "Many new lifetime friendships and connections",
    ],
    scheduleNote: "This schedule is a sample schedule and may vary depending on the location.",
    notIncluded: "Visa, flights, meals on the 2 days off, transportation on departure, excursions, spa treatments",
    area: [
      "La Finca is near the quiet village of Fasnia on the southeastern coast of Tenerife. The landscape here is raw and expansive. This is one of the island’s sunniest and driest regions, where volcanic slopes descend toward the Atlantic and are carved into dramatic ravines like the nearby Barranco de Hérguez. You’ll experience a more traditional side of Tenerife away from the tourist buzz.",
      "There’s a quietness here that’s hard to find anywhere else on the island. There are fewer crowds and more untouched nature, so the rhythm of life feels a bit simpler and more grounded. You can expect warm temperatures year-round, wide open views, and direct access to hiking trails and natural landscapes.",
    ],
    travel: {
      intro: ["Getting to Tenerife is simple. There are regular year-round flights from most major European cities, with direct flights and affordable connections via Barcelona and Valencia."],
      legs: [
        {
          title: "Closest airports",
          lines: [
            "Tenerife South Airport (TFS) – the main airport for international flights and the most commonly used by our students.",
            "Tenerife North Airport (TFN) – smaller, with more domestic and some European connections.",
            "Both airports are approximately 30–45 minutes from our venue near Fasnia.",
          ],
        },
        { title: "Free pickup", lines: ["We offer free pickup from both Tenerife South (TFS) and Tenerife North (TFN) on arrival day between 12:00 and 14:00. Your pickup details will be arranged after you complete the check-in form."] },
        { title: "Taxi", lines: ["Taxis are available at both airports if you arrive outside the pickup window. The journey is direct and typically costs around €35–60, depending on the airport and time of day."] },
      ],
      outro: ["We recommend booking a flight that arrives within the 12:00–14:00 pickup window so you can take advantage of our free transfer and enjoy a smooth arrival at the venue."],
    },
    testimonials: [1, 2, 4, 5, 6].map((n) => `${VIDEO}/2026/07/La-Casa-Shambala-La-Finca-Testimonials${n}.mp4`),
    usefulTitle: "More useful information",
    useful: ["Please contact our reservations team through our inquiries form and indicate that you’d like to be sent a detailed brochure."],
    petsNote: false,
    joinTitle: "Join us in La Finca!",
    joinText:
      "Become a Yoga Alliance Certified Yoga Teacher and discover the life-changing wisdom of yoga. Transform not only your life, but also create ripples of change in the lives of people around you. Join La Casa Shambala today.",
  },
];

/** Video testimonials from the retired Anaga (Tenerife) venue, shown on the testimonials page. */
export const ANAGA_TESTIMONIALS = [4, 7, 5, 2, 6].map((n) => `${VIDEO}/2026/01/La_Casa_Shambala_Anaga_Testimonial-${n}.mp4`);

export function locationBySlug(slug: string): ShambalaLocation | undefined {
  return SHAMBALA_LOCATIONS.find((l) => l.slug === slug);
}

export function formatMoney(amount: number, currency: ShambalaLocation["currency"]): string {
  return currency === "THB" ? `${amount.toLocaleString("en-US")} THB` : `€${amount.toLocaleString("en-US")}`;
}

/** Lowest package price at a location, for "from" labels. */
export function fromPrice(loc: ShambalaLocation): number {
  return Math.min(...loc.packages.flatMap((p) => p.prices.map((x) => x.amount)));
}
