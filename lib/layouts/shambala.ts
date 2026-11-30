// La Casa Shambala (/shambala): school-wide content ported from lacasashambala.com.
// Design follows the 8B "Farlight" glamping template (MIT, see app/shambala/CREDITS.md).

export const SHAMBALA = {
  name: "La Casa Shambala",
  short: "Shambala",
  legal: "La Casa Shambala LLC, Global Operations",
  email: "info@lacasashambala.com",
  supportEmail: "support@lacasashambala.com",
  complaintsEmail: "complaints@lacasashambala.com",
  phone: "+66 989 064 043",
  phoneHref: "tel:+66989064043",
  whatsapp: "https://wa.me/66989064043",
  social: {
    facebook: "https://www.facebook.com/lacasashambala/",
    instagram: "https://www.instagram.com/lacasashambala",
    youtube: "https://www.youtube.com/@la_casa_shambala",
    tripadvisor: "https://www.tripadvisor.com/Attraction_Review-g303907-d12874391-Reviews-La_Casa_Shambala-Ko_Pha_Ngan_Surat_Thani_Province.html",
    google: "https://share.google/HfrsptGmjYG7ZVKWg",
  },
  online: {
    yin: "https://online.lacasashambala.com/yin-ttc",
    zeroToYogi: "https://online.lacasashambala.com/zero-to-yogi",
  },
} as const;

export const BASE = "/shambala";

export interface NavLink {
  href: string;
  label: string;
  external?: boolean;
}

export const NAV_GROUPS: { title: string; links: NavLink[] }[] = [
  {
    title: "Yoga Teacher Training",
    links: [
      { href: `${BASE}/200h`, label: "200h YTTC" },
      { href: SHAMBALA.online.yin, label: "50 Hour Yin Teacher Training", external: true },
      { href: SHAMBALA.online.zeroToYogi, label: "7-Day From Zero To Yogi", external: true },
      { href: `${BASE}/dates`, label: "Dates & Rates" },
    ],
  },
  {
    title: "Locations",
    links: [
      { href: `${BASE}/locations/koh-phangan`, label: "Koh Phangan, Thailand" },
      { href: `${BASE}/locations/monchique`, label: "Monchique, Portugal" },
      { href: `${BASE}/locations/cadiz`, label: "Cádiz, Spain" },
      { href: `${BASE}/locations/ibiza`, label: "Ibiza, Balearic Islands, Spain" },
      { href: `${BASE}/locations/arafo`, label: "Arafo, Tenerife, Spain" },
      { href: `${BASE}/locations/la-finca`, label: "La Finca, Tenerife, Spain" },
      { href: `${BASE}/locations#new-location`, label: "New Location" },
    ],
  },
  {
    title: "Community",
    links: [
      { href: `${BASE}/about`, label: "About Us" },
      { href: `${BASE}/testimonials`, label: "Testimonials" },
      { href: `${BASE}/teachers`, label: "Teachers" },
      { href: `${BASE}/gallery`, label: "Gallery" },
      { href: `${BASE}/webinar`, label: "Webinar" },
      { href: `${BASE}/contact`, label: "Contact Us" },
    ],
  },
  {
    title: "Offers",
    links: [
      { href: `${BASE}/offers`, label: "Offers" },
      { href: `${BASE}/gift-voucher`, label: "Gift Voucher" },
    ],
  },
];

export const POLICY_LINKS: NavLink[] = [
  { href: `${BASE}/policies/terms-of-use`, label: "Terms of Use" },
  { href: `${BASE}/policies/terms-of-booking`, label: "Terms of Booking" },
  { href: `${BASE}/policies/community-standards`, label: "Community Standards & Policies" },
  { href: `${BASE}/policies/graduation-certification`, label: "Graduation & Certification Policy" },
  { href: `${BASE}/policies/complaints`, label: "Complaints Policy" },
  { href: `${BASE}/policies/privacy`, label: "Privacy Policy" },
  { href: `${BASE}/policies/cookies`, label: "Cookie Policy" },
  { href: `${BASE}/policies/payment-refund`, label: "Payment & Refund Policy" },
  { href: `${BASE}/policies/sexual-harassment`, label: "Sexual Harassment & Misconduct Policy" },
];

/** The rotating lines of the original home slider. */
export const HERO_LINES = [
  "Reconnect with your inner self through the sacred path of Yoga, guided by experienced teachers",
  "Make your passion a way to live aligned with your purpose",
  "Go deep in your practice and reflect that light in your day to day life",
  "Be part of a like-minded community around the world",
  "Get certified by Yoga Alliance International",
  "Discover different cultures at the same time you discover your real self",
];

export const PROGRAM_INTRO = [
  "Are you looking to make a change in your life? Step into your real passion, or realize a more meaningful way of living? Do you want to deepen your practice and find time to truly connect with yourself? Our 200h and 300h YTTC programs are designed to give you all the tools you need to create your own yoga class and provide you with the knowledge and experience to bring your practice to the next level.",
  "We provide you with an internationally recognised certification by Yoga Alliance, opening your path to limitless possibilities of giving Yoga back to the world. La Casa Shambala is a non-dogmatic school that supports your journey of self-discovery, guiding you through the traditional teachings of Hatha and Vinyasa and opening the space to allow you to reconnect and evolve. We provide you with the best soil, water and sun to grow, in a space where an opening of a single flower brings a celebration to the whole garden.",
];

export const SPECIAL =
  "We are fully committed to guiding people into their truth and essence, and we believe in the positive impact this creates in the world. We have several beautiful locations in different corners of the world adapting to your personal needs and preferences, from tropical, jungle-hugged venues to homey farms on the hilltops. We work with experienced and passionate teachers that align with our mission and purpose. We also bring Yoga out of the mat and into various community projects. La Casa Shambala is not only a Yoga School, but also a beautiful story we want you to be a part of.";

export const STATS = [
  { lead: "More than", value: "4000", label: "Students since 2017" },
  { lead: "Number", value: "5", label: "Best Retreats in Asia 2022" },
  { lead: "More than", value: "200", label: "Five-star reviews" },
];

export const TRIPADVISOR =
  "The care and dedication we bring to every stay are reflected in the words of those who have shared this space with us. Once again, we are proud to be recognized among the top-rated destinations on TripAdvisor. Thank you for making it possible!";

/** "Immerse yourself in love…" — the five lines of the home manifesto. */
export const PLEDGE = [
  { line: "Immerse yourself in love.", note: "Our call doesn’t stop on the mat, but in the seed that is planted in each and every one of you." },
  { line: "Health & yoga.", note: "Making food our medicine, and thinking of our medicine as our food." },
  { line: "Experience real community.", note: "When we get together, we are stronger, we inspire each other and create a safe space for honest expression." },
  { line: "Surround yourself with nature.", note: "From tropical, jungle-hugged venues to homey farms on the hilltops." },
  { line: "Let go & transform.", note: "We honour every master, but we will always remind you that the real master is you." },
];

export const QUOTE_RAMANA = {
  text: "Your own Self-Realization is the greatest service you can render the world.",
  author: "Shri Ramana Maharshi",
};

export interface ScheduleItem {
  time: string;
  what: string;
}

/** The 200h example day (homepage version). */
export const SCHEDULE_HOME: ScheduleItem[] = [
  { time: "07:00 – 08:00", what: "Kriya / Chanting / Meditation / Pranayama" },
  { time: "08:00 – 09:30", what: "Asana Practice – Hatha / Vinyasa" },
  { time: "09:30 – 10:30", what: "Breakfast" },
  { time: "10:30 – 13:30", what: "Philosophy / Anatomy / Teaching Methodology" },
  { time: "13:30 – 15:30", what: "Lunch" },
  { time: "15:30 – 17:30", what: "Asana Clinic" },
  { time: "17:30 – 18:30", what: "Asana Practice – Yin / Restorative Yoga" },
  { time: "18:30 – 19:30", what: "Dinner" },
  { time: "19:30 – 20:30", what: "Self-Study" },
];

/** The location-page / 200h-page example day. */
export const SCHEDULE_COURSE: ScheduleItem[] = [
  { time: "07:00 – 08:00", what: "Kriya / Meditation / Pranayama" },
  { time: "08:00 – 09:30", what: "Asana Practice – Hatha / Vinyasa" },
  { time: "09:30 – 10:30", what: "Breakfast" },
  { time: "10:30 – 12:00", what: "Philosophy / Anatomy / Teaching Methodology" },
  { time: "12:00 – 13:30", what: "Philosophy / Anatomy / Teaching Methodology" },
  { time: "13:30 – 15:00", what: "Lunch" },
  { time: "15:00 – 16:30", what: "Asana Clinic / Teaching Methodology" },
  { time: "16:30 – 18:00", what: "Asana Clinic / Teaching Methodology" },
  { time: "18:00 – 19:30", what: "Yin Yoga / Restorative Yoga" },
  { time: "19:30 – 20:30", what: "Dinner" },
  { time: "Evening", what: "Self Study" },
];

export const SCHEDULE_FOOTNOTE =
  "Please note that these schedules are an example only and are subject to change, based on locations and in line with seasonal changes.";

/** One day as five lights, for the home "day at the shala" scene. */
export const DAY_LIGHTS = [
  { light: "dawn", time: "07:00", name: "First light", items: ["Kriya / Chanting / Meditation / Pranayama"], photo: "/img/shambala/mq/venue-5.webp" },
  { light: "blue", time: "08:00", name: "Morning flow", items: ["Asana Practice – Hatha / Vinyasa", "Breakfast at 09:30"], photo: "/img/shambala/mq/venue-7.webp" },
  { light: "olive", time: "10:30", name: "The study", items: ["Philosophy / Anatomy / Teaching Methodology", "Lunch at 13:30"], photo: "/img/shambala/gallery/lf-6.webp" },
  { light: "fire", time: "15:30", name: "Asana clinic", items: ["Asana Clinic", "Asana Practice – Yin / Restorative Yoga at 17:30"], photo: "/img/shambala/gallery/al-2.webp" },
  { light: "star", time: "18:30", name: "Night", items: ["Dinner", "Self-Study from 19:30"], photo: "/img/shambala/gallery/ib-3.webp" },
] as const;

export interface CurriculumBlock {
  title: string;
  items: string[];
}

/** Homepage curriculum (8 blocks as printed). */
export const CURRICULUM: CurriculumBlock[] = [
  { title: "Asana", items: ["Two classes per day", "In-depth study of primary and intermediate asanas, key points of alignment, contraindications, and benefits", "Pranayama, mantras, and meditation", "Principles of Vinyasa and Hatha", "Teaching methodology"] },
  { title: "Alignment and adjustment", items: ["Planning and sequencing", "Breathing and motivating your students", "Observation and practice teaching – students of all levels", "Anatomy and physiology"] },
  { title: "Yoga as medicine", items: ["Anatomy of yoga, holistic health, and nutrition", "Chakras, Bandhas, Mudras", "Alignment and breathing", "Philosophy of yoga"] },
  { title: "History of Yoga", items: ["Chakras, Nadis, Kundalini", "The eight roads of Ashtanga yoga", "Classical and contemporary yogic texts (including the Bhagavad Gita, Patanjali’s Yoga Sutras, Hatha Yoga Pradipika)", "Lineages and yoga styles", "Sanskrit – pronunciation, and etymology"] },
  { title: "Launching a career in yoga, business, marketing", items: ["Business ethics and yoga careers", "Planning and retreat workshops"] },
];

export const COURSE_LENGTH = "18 Days (Thailand) / 18 Days (Rest of the world)";

export const PROGRAM_200H = [
  "A 200 hours YTTC can sound pretty intimidating at the beginning. Should I have years of practice on the mat? How good does my posture have to be during meditation? How difficult are the tests to obtain certification? The truth is, our 200h YTTC can be experienced in many ways. If you’re a long-term practitioner, with a strong foundation and plenty of self-study before you come, after the tuition you will be ready to begin hosting your classes in your community. During our training, you will receive all the tools you need to get a deep understanding of how to create a class and how to share your passion with others.",
  "Sometimes this course is taken by people that want to deeply connect with themselves or create a strong practice in their lives but are not interested in teaching others. We openly welcome those students too, as our trainings provide the safe space for everyone who is called within, often allowing for beautiful transformations to take place. We encourage you to listen to your body and your heart. Fear not, as our classes are prepared for you to get the best out of them in a way that suits everyone, no matter what the level or intention is. Our shala is never a place of competition, but a space of deep listening using our body as a tool to hear within.",
  "We offer an 18 days course that brings the mix of intensity, immersion and transformation. Our courses are shorter than most, allowing this experience to be shared by many more, however, we cover the same hours and topics that are required to offer you full certification. This brings its own beauty into the training, as our students are often able to fully integrate, face their limiting beliefs and take steps outside of their comfort zone, which in return brings beautiful transformations at the end, leaving many with memories and reflections that stay close to their hearts for a long time.",
  "200 hours is just that, 200 hours taken from the infinite knowledge and wisdom that the path of Yoga has to offer to you, so what you will learn during these 18 days with us is the groundwork. You will cover the areas and topics that are required by international Yoga Alliance, like philosophy, anatomy, teaching methodology, asana clinic and different practices such as Kriyas, mantras and asanas, to show you the big change that can happen inside when you strictly give yourself to this practice. We take our trainings very seriously, we want you to learn and get the best out of your time with us, but at the same time we empower you into your right to choose your own path, meaning that we honour every master, every lineage and every path. We will never tell you that there is only one truth, because we believe you will find that in your heart.",
  "When you train with us, you can expect 18 days of healthy food, ups and downs, unimaginable growth and an unforgettable experience surrounded by like-minded beings in a beautiful and nature-hugged paradise. We are here to support you in the path that walks you back home, the home within.",
];

export const INCLUSIONS_200H = [
  "Full 200 Hour Yoga Teacher Training Course",
  "Official RYT200 certificate from Yoga Alliance, recognised internationally",
  "Accommodation for duration of course (unless offsite)",
  "Delicious vegan/vegetarian food during course days, 3 meals per day (not included on the days off)",
  "Course material: Yoga Mat, Notebook, Netipot, Pens, Blocks and Straps",
  "Our 200 Hour TTC Manual written by professionals",
  "Pick up from meeting point on arrival day",
  "Wi-Fi",
  "Drinking Water",
  "Support and care from our local manager & team",
];

/** The 200h page curriculum (slightly different wording from the homepage). */
export const CURRICULUM_200H: CurriculumBlock[] = [
  { title: "Asana", items: ["Two classes per day", "In-depth study of primary and intermediate asanas, key points of alignment, contraindications, and benefits", "Pranayama, mantras, and meditation", "Principles of Vinyasa and Hatha", "Teaching methodology"] },
  { title: "Alignment and adjustment", items: ["Planning and sequencing", "Breathing and instructions on practice with future students", "Observation and teaching practice – students of all levels", "Anatomy and physiology"] },
  { title: "Yoga as medicine", items: ["Anatomy of yoga, holistic health, and nutrition", "Chakras, Bandhas, Mudras", "Alignment and breathing", "Philosophy of yoga"] },
  { title: "History of Yoga", items: ["Chakras & Nadis", "The eight roads of Ashtanga yoga", "Classical and contemporary yogic texts (including the Bhagavad Gita, Patanjali’s Yoga Sutras, Hatha Yoga Pradipika)", "Lineages and yoga styles", "Sanskrit – pronunciation, and etymology"] },
  { title: "Launching a career in yoga, business, marketing", items: ["Planning and retreat workshops", "Business ethics and yoga careers"] },
];

export const YOGA_IS = "Yoga is to put together what has never been separated";

export interface Faq {
  q: string;
  a: string[];
}

/** Dates & Rates FAQ plus answers found elsewhere on the site. */
export const FAQS: Faq[] = [
  { q: "How long is the yoga teacher training course?", a: ["The course duration is 18 days. The first day listed on your course dates is the arrival day and the final day is the departure day, with the graduation ceremony and official certification in the morning."] },
  { q: "What yoga styles are taught?", a: ["The course certifies you in Hatha and Vinyasa styles.", "Daily asana classes also include Yin and Restorative yoga, but theoretical aspects of these styles are not covered per Yoga Alliance guidelines."] },
  { q: "Will I receive a certification after completing the course?", a: ["Yes! After completing the course, you’ll earn the internationally recognized RYT200 certification in Hatha and Vinyasa styles."] },
  { q: "Do I need years of practice?", a: ["Our 200h YTTC can be experienced in many ways. Long-term practitioners leave ready to host their own classes, and we openly welcome students who want to deeply connect with themselves or create a strong practice but are not interested in teaching others. Our shala is never a place of competition."] },
  { q: "How do I book?", a: ["We do not offer direct bookings via this website. Your booking form is a request: your information is sent to our team to check availability and we will get back to you no later than 24 hours.", "Reservations require a deposit of 30% of the total course price. The deposit is non-refundable but may be transferred to another course date or location with a minimum of 30 days’ notice."] },
  { q: "Are the shared rooms mixed?", a: ["Our shared rooms and dorms are mixed gender (though often all female). If you’d prefer a single-sex room, please request it when booking — we’ll do our best to accommodate you."] },
  { q: "Can I bring my pet?", a: ["We appreciate our furry friends, but to maintain a focused environment for our yoga practice, pets are not permitted at our venues."] },
];

export interface WrittenTestimonial {
  text: string[];
  name: string;
}

export const WRITTEN_TESTIMONIALS: WrittenTestimonial[] = [
  {
    text: ["I have registered for this yoga teacher training with the intention to learn more about yoga. I liked the location in the photos, from the date it fit great, yes, so, why not?! What I was allowed to experience in the 3 weeks was more than I could ever have imagined. I experienced three intense weeks full of love, full of acceptance and with a wonderful journey to myself. I will be forever grateful to my two teachers and the participants for the wonderful experience we had together."],
    name: "Nahid Meierhofer",
  },
  {
    text: ["I just arrive home from my 200 hours yoga teacher training in Bacalar it was a magical experience if you need some time for yourself a pause to digest and ask yourself where to go next I recommend La Casa Shambala I met wonderful people, the teachers were both authentic grateful and willing to share their love and light the management is also very special they want you feel like at home and they do everything with so much love and passion."],
    name: "Margarita Leano",
  },
  {
    text: ["My YTT experience with La Casa Shambala exceeded every one of my expectations. I’m so grateful for the thought and effort that was put into organising every aspect of this course, from the most incredible and authentic teachers who brought centuries of wisdom into the space for us, to the love and care given to me and others in the times when we needed it the most. I will forever cherish all the deep connections I’ve made, all the physical and mental nourishment that I absorbed and all the teachings that will always guide me in my practice. I have grown so much and even though my journey has only began, I feel so fulfilled at this stage of my path, all thanks to the people of La Casa Shambala. Highly recommend it!"],
    name: "A Shambala graduate",
  },
  {
    text: [
      "This was for sure one of the most beautiful experiences of my life. This is more than a YTT, it’s a community, a family, a safe space for self-development. I immediately felt cared for. My training was in Bacalar, Mexico at the beautiful lagoon. The accommodation is simple but super natural and pretty. The Yoga Shala is incredible and the food was colorful and very tasty. Lulu La Bruja is like a little family as well, the people are kind and willing to help. Jessica and Melissa were awesome teachers. They adapted to our rhythm and became our friends. They made the ancient yoga tradition very accessible and I learned so much about yoga, philosophy, spirituality, myself and others. This training also includes Meditation, Kriya, Pranayama, Chakras, Thai Massage... for me the perfect combination. I fell in love with yoga even more and they made me want to do my 300hr as well.",
      "Rakel was also there with us and it was so lovely to spend time with her and learning from her. Thank you for making this possible! Last but not least, one of the most important parts of this training is definitely Carolina, the manager. She is always there for everyone, caring and loving - there’s no way to not love this wonderful person! La Casa Shambala and all the people I shared this training with have a special place in my heart now. Thank you for everything! Besos.",
    ],
    name: "Alina Louisa",
  },
  {
    text: ["I came across yoga several years ago and ever since it became an important part of my life. Thanks to La Casa Shambala I got a chance not only to improve myself in my practice but also got to become a member of a wonderful yogi community. During a 21-day training in lovely Bacalar, Mexico I was given a big portion of knowledge and got to meet beautiful, amazing people - including participants, management staff and teachers. Definitely one of the best experiences of my life so far. Xoxos!"],
    name: "Nat Cytrynowska",
  },
  {
    text: [
      "In January 2022 I did the 200hr hatha training in Bacalar Mexico, with great pleasure. The teachers were amazing, had great passion and knowledge and made me even more excited about a yogic lifestyle. I learned a lot about what it’s like to be a teacher, about correct poses and about yoga philosophy.",
      "During the theory lessons there was enough room for breaks, and I liked the day structure. I’m not very good at sitting still all day so this was perfect for me. I struggled with the vegan food at first, because I have an extremely active job normally and eat a lot more, but I trusted the process and was happy to see my body adjusted. I really enjoyed the food, which was made with so much care. It was also possible to buy extra healthy vegan snacks, and other snacks nearby.",
      "The group was amazing, never any bad vibes, and am very happy with the community of girls that still keep in contact. Priceless to have so much support. The organization of the retreat was well managed, any problems that arose were handled straight away, with so much love. I really felt cared for, and able to focus 100% on the course.",
      "This is a course designed from the heart, and it has taught me so much, and not just about yoga. The only thing I didn’t like was the dorm bed matras, because I’m a light sleeper. But I was able to sleep outside on one of the beds in the garden and absolutely loved that! I can recommend this course for sure!",
    ],
    name: "Eva Molenaar",
  },
];

export const ABOUT = {
  title: "What is La Casa Shambala?",
  paragraphs: [
    "We are a community created in 2016 that stands up for the power of reconnecting within, through the practice of Yoga. Our belief is to bring all the blessings we receive during our experiences into the regular world with passion and a variety of projects. The founder, Rakel Lopez, arrived at the magical island of Koh Phangan in Thailand with the intention of renting a bungalow on the beach and offering acupuncture services after finishing her studies in India.",
    "Things turned out pretty different and what was meant to become a little community project, has now expanded into a worldwide community of like-minded beings coming together to follow their hearts and finding peace in themselves through our Yoga Teacher Training courses.",
    "We are a family of more than 20 brothers and sisters managing, teaching and assisting courses in multiple locations.",
    "We are not only represented by a mandala, we are a mandala. We expand with every deep breath, every new discovery and every new expressed emotion. We all grow in the power of our community.",
    "Yoga Teacher Training is the common phrase in the language of reconnection used in a very saturated spiritual market. Our mission is to first guide you into your inner power, the one that you will only be able to find in total silence and presence, and then give you the tools and support so you can guide others in the same way. We are a non-dogmatic school; we honour every master, but we will always remind you that the real master is you.",
    "We don’t know where or how far this expansion will go, or how many souls are going to be a part of this adventure… but we hope it will be many of you! Our call doesn’t stop on the mat, but in the seed that is planted in each and every one of you, rooted deep to give you the abilities to blossom into beautiful, healthy & colourful flowers that will create magical gardens all around the world.",
  ],
  communityTitle: "Community",
  community: [
    "Community is a very important concept in our project. For us, it means working together in a holistic way to observe the way we relate in this life. When we get together, we are stronger, we inspire each other and create a safe space for honest expression where emotions and authenticity is welcomed. In that union, we can receive infinite benefits, from being able to be independent in the way we feed ourselves to having our needs met, physically, emotionally and spiritually.",
    "We believe that we can create a different world, not from the outside, but from within, trusting that everything comes from the divine inspiration that relies on you remembering your power. Community can be physically present or connected by heart. We have had many people come through our doors to complete their YTTC, making connections and friendships for years to come. We have seen those bonds grow, our students creating their own communities, expanding La Casa Shambala’s family all around the globe. We are proud and honoured to have played a part in these beautiful transformations.",
    "Yoga means Union which is the purpose of our community and the reason why we always encourage our students to also bring their experience out of the mat, making it a superpower not only in their day-to-day lives, but also in the lives of those that surround them.",
    "Our intention is to continue creating movements and expansions that benefit all of us, awaken our self-power and bring out our freedom. We strive to create a space that allow us to shine, rise and let go, building a net of people living in pure love, as it is in that love that we can share, give and receive.",
  ],
};

export const TEACHERS_INTRO = [
  "At La Casa Shambala, our teachers are more than instructors — they are guides on a path of transformation. With deep experience and a passion for sharing yoga as a way of life, they support you in reconnecting with your true essence.",
  "Our Teacher Training programs go beyond certification. Through practice, philosophy, and self-inquiry, you will not only learn how to teach, but how to embody yoga and step into your purpose.",
];

/** Black Friday 2026: ends midnight Monday 30 November CET (= 1 Dec 00:00 CET). */
export const BLACK_FRIDAY = {
  endsAt: "2026-11-30T23:00:00Z",
  banner: "Black Friday Sale 🦋 Save up to €300!",
  headline: "Biggest offer of the year! ✨",
  poem: [
    "In the yogic tradition, black represents transformation.",
    "A journey into the unknown.",
    "A time to explore your shadows and reconnect with who you truly are.",
    "Use the darkness of winter as your cocoon.",
    "A season of self-reflection, inner work and growth.",
    "Rediscover yourself and become who you’ve always dreamt of being.",
    "Let this season be your rebirth into a transformed you.",
    "Emerge in 2027 with your yogi wings.",
  ],
  offer: ["Save €300 on all 2026 courses!", "Save €250 on selected 2027 courses!"],
  code: "BLACK",
  dates: [
    { place: "Koh Phangan, Thailand", dates: "17 Nov – 04 Dec 2026" },
    { place: "Monchique, Portugal", dates: "19 Nov – 06 Dec 2026" },
    { place: "La Finca, Tenerife", dates: "23 Nov – 10 Dec 2026" },
    { place: "Ibiza, Spain", dates: "30 Nov – 17 Dec 2026" },
    { place: "Cádiz, Spain", dates: "03 – 20 Dec 2026" },
    { place: "Koh Phangan, Thailand", dates: "11 – 28 Dec 2026" },
    { place: "La Finca, Tenerife", dates: "04 – 21 Jan 2027" },
    { place: "Arafo, Tenerife", dates: "10 – 27 Jan 2027" },
    { place: "Ibiza, Spain", dates: "14 – 31 Jan 2027" },
    { place: "La Finca, Tenerife", dates: "28 Jan – 14 Feb 2027" },
    { place: "Monchique, Portugal", dates: "02 – 19 Feb 2027" },
    { place: "Ibiza, Spain", dates: "06 – 23 Feb 2027" },
    { place: "Arafo, Tenerife", dates: "14 Feb – 03 Mar 2027" },
    { place: "Cádiz, Spain", dates: "18 Feb – 07 Mar 2027" },
  ],
  steps: ["Pick your Location, Date, and Accommodation.", "Enter the code BLACK on your Booking Form.", "We’ll reach out with all the next steps (and a warm hello)."],
  terms: ["Only 5 Black Friday spaces available per course.", "Only valid for direct bookings.", "Cannot be combined with other promotions."],
  /** Course starts (YYYY-MM-DD) in the Black Friday list, and the saving shown in the calendar. */
  starts: {
    "2026-11-17": 300, "2026-11-19": 300, "2026-11-23": 300, "2026-11-30": 300, "2026-12-03": 300, "2026-12-11": 300,
    "2027-01-04": 250, "2027-01-10": 250, "2027-01-14": 250, "2027-01-28": 250, "2027-02-02": 250, "2027-02-06": 250, "2027-02-14": 250, "2027-02-18": 250,
  } as Record<string, number>,
};

export interface Offer {
  id: string;
  title: string;
  emoji: string;
  saving: string;
  intro: string[];
  lists?: { title: string; items: string[] }[];
  code: string;
  steps: string[];
  terms: string[];
  note?: string;
}

export const OFFERS: Offer[] = [
  {
    id: "early-bird",
    title: "Early Bird Bookings",
    emoji: "🐛",
    saving: "Save €300 (฿10,000)",
    intro: [
      "Are you calendar-conscious or cost-conscious?",
      "Book your Yoga Teacher Training at least 3 months in advance, and you’ll save €300 (฿10,000) on your course. So you have more money available for flights, smoothies, beach dinners, or whatever brings you joy. Plus, you get extra time to plan, prepare, and ease into the journey.",
    ],
    lists: [
      { title: "Save €300 in these locations", items: ["Koh Phangan, Thailand", "Monchique, Portugal", "Cádiz, Spain", "Ibiza, Spain"] },
      { title: "Save €200 in these locations", items: ["Arafo, Tenerife, Spain", "La Finca, Tenerife, Spain"] },
    ],
    code: "EARLYBIRD",
    steps: ["Pick your Location, Date, and Accommodation.", "Enter the code EARLYBIRD on your Booking Form.", "We’ll reach out with all the next steps (and a warm hello)."],
    terms: ["Only valid for direct bookings.", "Must be booked at least 3 months ahead.", "Cannot be combined with other promotions.", "But it can be combined with a gift card.", "Only 6 early bird spaces are available per course."],
  },
  {
    id: "bring-a-friend",
    title: "Bring a friend, begin together.",
    emoji: "🤝",
    saving: "Save €200 each",
    intro: ["Start 2026 by sharing a transformative journey with a friend at Shambala’s internationally certified Yoga Teacher Training. Use code FRIENDS for €200 off each."],
    code: "FRIENDS",
    steps: [
      "Choose your location, preferred date and accommodation.",
      "Complete the booking form, click the checkbox ‘have a voucher or discount code’, enter the special discount code FRIENDS.",
      "Our team will be in contact to finalise the payment.",
    ],
    terms: ["Valid for direct bookings only.", "Use the code FRIENDS to activate the promo.", "Not to be combined with any other offer.", "Can be combined with the gift card."],
  },
  {
    id: "thai-locals",
    title: "Thailand Locals 🇹🇭",
    emoji: "🙏",
    saving: "Save 25% in Koh Phangan",
    intro: [
      "The island of Koh Phangan in Thailand was our very first school. Today, we have seven yoga schools around the world.",
      "We are very thankful to Thailand and to the kind Thai people who welcomed us and made us feel at home. As a thank you, we want to give back.",
      "If you are a Thai citizen, you get 25% off any yoga teacher training package at our Koh Phangan Yoga School. Only 3 places are available on each course with this offer.",
    ],
    note: "หมายเหตุ: หลักสูตรนี้สอนเป็นภาษาอังกฤษเท่านั้น (Please note: This course is taught in English only.) Kop Kun Kaa, Thailand. 🇹🇭 Kop Kun Kaa, Thai People. 🙏",
    code: "SAWASDEE",
    steps: ["Choose your course dates in Koh Phangan.", "Enter the code SAWASDEE on your booking form.", "Our team will contact you with the next steps."],
    terms: ["Valid for direct bookings only.", "Valid only for courses in Koh Phangan, Thailand.", "Maximum of 3 discounted places per course.", "Cannot be combined with other offers.", "Can be used with a gift card."],
  },
];

export const WHY_US = [
  "Over 50 Courses Available: Across 6 beautiful locations in 3 countries.",
  "Globally Recognized: 5-star reviews and accredited by Yoga Alliance.",
  "A Safe Space for Transformation: Immerse in nature and a supportive community.",
];

export const WEBINAR = {
  startsAt: "2026-11-30T09:00:00Z",
  when: "30 November 2026 | 16:00 Bangkok (UTC +7)",
  teaser: "Join our free live webinar & Q&A on 30th November and explore if La Casa Shambala is the right school for you.",
  title: "A Real Conversation About Becoming a Yoga Teacher",
  intro: [
    "If you’re reading this, you are likely feeling a calling to make yoga a more integral part of your life. However, as with any new adventure, there are questions and fears about the unknown. This webinar is designed to give you peace of mind, a calm conscience, and a firm reassurance of what it means to become a certified Yoga Teacher with La Casa Shambala.",
    "Join us for an open, honest Q&A about our 200-Hour Yoga Teacher Training: what it is, what it asks of you, and how to know if this path (and this community) is right for you.",
    "This is not a sales pitch. It’s an invitation to explore, ask questions, and feel into what’s true for you.",
  ],
  sections: [
    {
      title: "Who We Are",
      body: [
        "La Casa Shambala is a home for self-discovery through yoga. We are an internationally recognised Yoga Alliance–certified school offering teacher trainings in seven intentionally chosen locations around the world.",
        "More than a school, we are a community: a place where people meet their soul family, reconnect with their bodies, and learn how to live with greater awareness, balance, and freedom.",
      ],
    },
    {
      title: "Why We Do It",
      body: [
        "We create spaces where you can simply be yourself… and feel absolutely free to do so.",
        "La Casa Shambala is a home where you can slow down, take a deep breath, and reconnect with your body in a way that feels natural and grounding. It’s a community where you’re surrounded by open-minded, like-hearted people who are also exploring what it means to live with more freedom and intention.",
        "Our trainings are about creating space: space to move, to feel, and to listen to what’s true for you. And slowly with time and trust, not only will you feel more at home with us, but you’ll start to feel more at home in yourself.",
        "We believe that yoga is the way home.",
      ],
    },
    {
      title: "What is a 200-Hour Yoga Teacher Training?",
      body: [
        "A 200-Hour Yoga Teacher Training (YTT200) is the internationally recognised foundation to become a registered yoga teacher with Yoga Alliance.",
        "More importantly, it is a process of self-awareness.",
      ],
      list: ["How the body moves, breathes, and regulates itself", "How to practice and teach yoga safely and responsibly", "How to cultivate awareness: of yourself, others, and the world around you"],
      after: ["A yoga teacher training isn’t a performance. It’s a deep, heartfelt journey of observing, unlearning, and becoming more of who you truly are."],
    },
    {
      title: "What is a course like with La Casa Shambala?",
      body: [
        "Students often tell us it feels like coming home.",
        "You’ll be welcomed into a grounded, nurturing environment where you’re valued as an individual and supported as part of a community. We guide you through the process with clarity, care, and high standards. And always respect your autonomy and personal pace.",
        "Total freedom. Total authenticity. Total connected community.",
      ],
    },
  ] as { title: string; body: string[]; list?: string[]; after?: string[] }[],
  locationsNote:
    "We offer our 200-Hour YTT across 6 unique locations, each immersed in nature and chosen to support deep learning and connection. During the webinar, we’ll help you understand which location best aligns with your budget, energy, and intentions. Because where you learn matters.",
  forYou: [
    "You’re curious if a YTT200 is the right next step for you.",
    "You’re already sure you want to become a teacher, but have a few questions.",
    "You’re considering La Casa Shambala, but you want to feel our energy.",
    "You’re ready for a more expansive experience of life.",
    "You value community, authenticity, and freedom.",
  ],
  gift: {
    title: "Webinar gift: From Zero to Yogi course (worth €19,99)",
    intro: "As a thank you for joining the webinar, you’ll receive our 7-day course “Zero to Yogi” for free.",
    teaches: ["What yoga really is – beyond the physical practice", "The philosophy behind yoga’s life-changing principles", "Different styles of yoga and how they support your goals"],
    includes: ["14 short video lessons over 7 days", "A balance of theory and practice sessions", "An introduction to Hatha, Vinyasa and Yin Yoga"],
    outro: "It gives you the confidence to start from where you are. Even if that’s from Zero.",
  },
  host: {
    name: "Irene Sánchez",
    bio: [
      "Irene Sánchez is an international yoga teacher and teacher trainer whose heart was captured by yoga as a path of healing, self-love, and conscious connection. What began as a personal journey naturally became her vocation: sharing yoga as a transformative and empowering practice.",
      "With over 8 years of teaching experience and more than 6 years training future yoga teachers, Irene specializes in guiding students not only in practice, but in the art of teaching with clarity, creativity, and confidence.",
      "She is ERYT-500, with training in Hatha, Vinyasa, Aerial Yoga, Yin Yoga, Bodywork, as well as pranayama, meditation, chakras, mantras, mudras, koshas, Ayurveda, and Yoga Nidra. Her classes blend technical precision with embodied wisdom, offering a grounded yet soulful experience.",
      "Her teaching invites students to meet themselves with honesty, presence, and compassion both on and off the mat.",
    ],
  },
  close: ["Ask your questions.", "Feel into what’s next.", "We’ll meet you exactly where you are."],
};

export const GIFT_VOUCHER = {
  intro:
    "Is there someone you love who dreams of teaching yoga or deepening their practice? Offer them a life-changing experience by contributing to their yoga journey with a Gift Voucher. Available in denominations of €200, €500, and €1000, these vouchers can be applied to our world-class yoga courses.",
  amounts: [200, 500, 1000],
  steps: [
    "Select a Gift Voucher: choose from €200, €500, or €1000 options.",
    "Fill the Form: don´t forget to add the country code to the WhatsApp number.",
    "Click Request Voucher: our team will be in touch to finalise payment and solve any questions.",
    "Special Access: includes pre-course content to prepare for an unforgettable experience.",
    "Personalized Certificate: add the recipient’s name along with a heartfelt message. This card is ready to be printed or sent digitally.",
    "Flexible Scheduling: the recipient can choose the course dates and location that best suit them.",
  ],
  why: [
    "Over 40 Courses Available: Across 6 beautiful locations in 3 countries.",
    "Globally Recognized: 5-star reviews and accredited by Yoga Alliance.",
    "A Safe Space for Transformation: Immerse in nature and a supportive community.",
  ],
};

export const GUIDE = {
  title: "Get Our Free YTTC Guide",
  body: "There are a lot of YTTC programs out there, but they are not all of the same caliber and quality. Grab our Free YTTC Guide to learn what to look for and the questions to ask to help you decide on where to invest your time and energy to ensure you get the best of the best in training and experience.",
};

export const NEWSLETTER = {
  title: "Subscribe to The Shambala Buzz Newsletter!",
  body: "Be the first to know about special offers + get a free gift 😍",
};

export const NEW_LOCATION = { title: "Portugal?", line: "Sim, por favor!", cta: "Join the waitlist" };

export const INQUIRY_LOCATIONS = [
  "Koh Phangan, Thailand",
  "Monchique, Portugal",
  "Cadiz, Spain",
  "Arafo, Tenerife, Spain",
  "La Finca, Tenerife, Spain",
  "Ibiza, Spain",
  "New Venue, Portugal",
];

export const HEARD_FROM = ["Word of mouth", "Google Search", "Online Retreat Website", "Social Media", "Other..."];

export const BOOKING_NOTE = [
  "Thank you for choosing to reserve your spot for one of La Casa Shambala’s Yoga Teacher Training Certification courses.",
  "Please note: We do not offer direct bookings via this website. This is only a request. Your information will be sent to our team to check availability and will get back to you no later than 24 hours.",
  "If you are already in contact with a member of our team, there is no need to fill this out. You can continue to speak to them via email: info@lacasashambala.com. Otherwise, kindly fill out the below information and we reach out very soon!",
];

export const GALLERY_GROUPS: { title: string; photos: string[] }[] = [
  { title: "La Finca, Tenerife, Spain", photos: [1, 2, 3, 4, 5, 6].map((n) => `/img/shambala/gallery/lf-${n}.webp`) },
  { title: "Koh Phangan, Thailand", photos: [1, 2, 3, 4, 5, 6].map((n) => `/img/shambala/gallery/kp-${n}.webp`) },
  { title: "Ibiza, Spain", photos: [1, 2, 3, 4, 5, 6].map((n) => `/img/shambala/gallery/ib-${n}.webp`) },
  { title: "Alicante, Spain", photos: [1, 2, 3, 4, 5, 6].map((n) => `/img/shambala/gallery/al-${n}.webp`) },
  { title: "Arafo, Tenerife, Spain", photos: [1, 2, 3, 4, 5, 6].map((n) => `/img/shambala/gallery/af-${n}.webp`) },
  { title: "Cádiz, Spain", photos: [1, 2, 3, 4, 5, 6].map((n) => `/img/shambala/gallery/cd-${n}.webp`) },
  { title: "Monchique, Portugal", photos: [1, 2, 3, 4, 5, 6].map((n) => `/img/shambala/gallery/mq-${n}.webp`) },
];
