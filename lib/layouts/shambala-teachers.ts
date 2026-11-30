// La Casa Shambala teachers, from lacasashambala.com/teachers (text verbatim).

export interface ShambalaTeacher {
  slug: string;
  name: string;
  photo: string;
  credentials: string[];
  bio: string[];
  /** As printed under "Teaching Locations". */
  locations: string;
  languages?: string;
  instagram?: string;
}

const P = "/img/shambala/teachers";

export const SHAMBALA_TEACHERS: ShambalaTeacher[] = [
  {
    slug: "irene-sanchez",
    name: "Irene Sánchez",
    photo: `${P}/irene-sanchez.webp`,
    credentials: ["E-RYT 500 Yoga Teacher", "Over 8 years of teaching experience", "Over 6 years of training yoga teachers", "Trained in Hatha, Vinyasa, Aerial Yoga & Yin Yoga", "Studies in Bodywork, Pranayama, Meditation, Chakras, Mantras, Mudras, Koshas, Ayurveda & Yoga Nidra"],
    bio: [
      "Irene Sánchez is an international yoga teacher and teacher trainer whose heart was captured by yoga as a path of healing, self-love, and conscious connection. What began as a personal journey naturally evolved into her vocation: sharing yoga as a transformative and empowering practice.",
      "With extensive experience in both teaching and training future teachers, Irene specialises in guiding students not only in their practice but in the art of teaching with clarity, creativity, and confidence. Her approach blends technical precision with embodied wisdom, creating classes that are both structured and deeply intuitive.",
      "Her teaching invites students to meet themselves with honesty, presence, and compassion — both on and off the mat.",
    ],
    locations: "Koh Phangan, Thailand",
    instagram: "irene.auradragon",
  },
  {
    slug: "maite-mendez",
    name: "Maite Méndez",
    photo: `${P}/maite-mendez.webp`,
    credentials: ["E-RYT 500 Yoga Teacher", "Over 10,000 hours of teaching experience in trainings, classes, retreats, and workshops worldwide", "Specialised in Vinyasa Flow, Hatha, Yin & Aerial Yoga", "Tantra Facilitator", "Aguahara Therapist"],
    bio: [
      "Maite Méndez is a holistic wellness mentor, yoga and meditation teacher, dedicated to supporting others in creating their dream life. She has been practising yoga for nearly 20 years and teaching since 2012. Her journey with yoga opened a deeply creative and multidimensional path, helping her reconnect with herself and her inner truth.",
      "Inspired by the silence and peace of the ocean, Maite brings a sense of depth, calm, and emotional connection into her classes, meditations, and mentorships. She believes that within stillness we can truly access the heart’s deepest desires and remember our power as co-creators of our reality.",
      "Her teachings are an invitation to reconnect with the essence of who we are — individual expressions of the same vast ocean of life.",
    ],
    locations: "Cádiz, Spain",
    instagram: "mandalablueyoga",
  },
  {
    slug: "johanna-hellinger",
    name: "Johanna Hellinger",
    photo: `${P}/johanna-hellinger.webp`,
    credentials: ["Over 20 years of personal yoga practice", "Over 11 years of teaching experience", "Training in Ayurveda & Traditional Chinese Medicine (5 Elements)", "Currently training as a Yoga Therapist", "Specialised in Vinyasa, Hatha, Restorative & Yin Yoga", "Roll Model Method (Self-Myofascial Release)", "Experience teaching seniors and beginner students"],
    bio: [
      "Johanna Hellinger discovered yoga over 20 years ago during a time of sciatic pain and stress, when she needed it most. What began as a personal healing journey soon expanded into a lifelong path of exploration, taking her to India and into the depths of ancient spiritual traditions.",
      "Through years of dedicated study and teaching, Johanna has developed a deep understanding of the physical body and the subtle connection between breath, emotions, and the energetic system. Her approach is rooted in the therapeutic application of yoga, integrating knowledge from science, Ayurveda, and Traditional Chinese Medicine to support each individual in finding balance in their lives.",
      "Inspired by traditions such as Krishnamacharya and Sivananda Yoga, her teaching combines structure with sensitivity, always encouraging a kind, mindful, and embodied practice. She invites students to cultivate presence — the most valuable gift we can offer ourselves and others — and to carry the wisdom of yoga beyond the mat into everyday life.",
    ],
    locations: "Cádiz, Spain",
    instagram: "yogana_love_this",
  },
  {
    slug: "susanna-bologna",
    name: "Susanna Bologna",
    photo: `${P}/susanna-bologna.webp`,
    credentials: ["E-RYT 500 Yoga Teacher", "200-hour Yoga Teacher Training, Barcelona (2015)", "Practising since 2014 (India)", "Ongoing studies in movement and diverse body practices"],
    bio: [
      "Susanna Bologna discovered yoga as a gateway to understanding her body, but what made her fall in love were the deeper layers that unfolded through the practice.",
      "For her, yoga is a path that connects all aspects of being, cultivating self-awareness and meaningful connection. She never consciously chose yoga as a career; she simply kept practicing, and sharing her experience naturally became her path.",
      "Today, Susanna is an E-RYT 500 teacher whose studies extend into movement, somatic work, and training. She has been teaching for over 10 years and leading teacher trainings since 2023.",
      "She is especially passionate about asana clinics and has developed a deep understanding of anatomy in motion, while also sharing energetic practices such as mudras, bandhas, pranayama, and meditation.",
      "Susanna believes that the true magic lies within each of us.",
    ],
    locations: "Cádiz, Spain",
    languages: "English, Italian, Spanish",
    instagram: "themovingsusa",
  },
  {
    slug: "sofia-gousgoula",
    name: "Sofia Gousgoula",
    photo: `${P}/sofia-gousgoula.webp`,
    credentials: ["E-RYT 500 Yoga Teacher", "Over 10 years of teaching experience", "Teacher Trainer since 2023", "Studies in movement, somatic work & functional training", "Specialised in Asana Clinics, Anatomy in Movement & Energetic Practices (Mudras, Bandhas, Pranayama, Meditation)"],
    bio: [
      "Sofia Gousgoula discovered yoga at the age of 15 and has been drawn to it ever since for the sense of connection and safe space it creates — a home within.",
      "She chose yoga as a career to share this journey with others, believing that through sharing, our paths become richer and more easeful. Sofia is a 500-hour Registered Yoga Teacher (RYT 500) with five years of teaching experience, bringing a deep understanding of mindful movement shaped by her background in dance and other disciplines.",
      "Rooted in Ashtanga, she now also teaches Hatha, Vinyasa, and Yin Yoga. She has a strong passion for anatomy and asana clinics, supporting students in exploring how their bodies naturally want to move rather than forcing shapes. She also loves sharing teachings on chakras, yoga history, and philosophy.",
      "Wherever you are on your path, Sofia looks forward to meeting you on the mat.",
    ],
    locations: "Cádiz, Spain",
  },
  {
    slug: "victoria-parra",
    name: "Victoria Parra",
    photo: `${P}/victoria-parra.webp`,
    credentials: ["500+ hours Yoga Teacher Training (Hatha, Vinyasa & Iyengar Yoga)", "Reiki Studies (2008)", "Degree in Human Nutrition", "Ongoing studies in Yin Yoga & Traditional Chinese Medicine"],
    bio: [
      "Victoria Parra is a yoga teacher whose journey began through music and human connection before naturally expanding into the healing arts. Her early studies in Reiki and Human Nutrition laid the foundation for a holistic understanding of the body and well-being.",
      "She discovered yoga in 2015, and what started as a personal practice soon evolved into a lifestyle and philosophy that continues to guide her path. With a strong commitment to continuous learning, Victoria integrates different styles and traditions into her teaching, creating a space that honours both movement and stillness.",
      "Her approach is rooted in presence, breath, and lived experience, guiding students to reconnect with themselves in an authentic and embodied way. Above all, she remains a lifelong student, sharing yoga as a path of exploration, awareness, and inner transformation.",
    ],
    locations: "Cádiz, Spain",
    languages: "English, Spanish",
  },
  {
    slug: "yamuna-devi",
    name: "Yamuna Devi",
    photo: `${P}/yamuna-devi.webp`,
    credentials: ["E-RYT 500 Yoga Teacher", "200h Hatha Yoga Teacher Training", "400h AcroYoga (Levels 1 & 2)", "100h Yin Yoga Training", "50h Bodywork Training", "Over 17 years of teaching experience (since 2008)"],
    bio: [
      "Yamuna Devi is an experienced yoga teacher whose path has been deeply shaped by devotion, lineage, and lived practice. Yoga has been a powerful tool in her life, supporting her in healing her heart and cultivating deep self-love and compassion — both for herself and for others.",
      "With over 17 years of teaching experience, Yamuna shares her practice with depth, authenticity, and devotion. Her teachings weave together traditional and subtle aspects of yoga, including Bhakti Yoga, Chakras, Mantras, Mudras, Koshas, Ayurveda, Yoga Nidra, Meditation, and Pranayama, alongside teaching methodology.",
      "Her presence invites students into a space of connection, openness, and inner exploration, where yoga becomes a path back to love and truth. Inspired by the wisdom of Rumi, she reminds us that the journey is not about seeking love, but about removing the barriers we have built against it.",
    ],
    locations: "La Finca, Spain",
    instagram: "yamflow",
  },
  {
    slug: "sara-ramalho",
    name: "Sara Ramalho",
    photo: `${P}/sara-ramalho.webp`,
    credentials: ["Yoga Teacher Training in Hatha, Ashtanga Vinyasa & Sivananda Yoga (Dharamsala, 2013)", "Reiki Master", "Studies in Chakra Balancing, Crystal & Sound Healing", "Thai Massage Training", "Experience teaching a wide range of yoga styles and disciplines"],
    bio: [
      "Sara Ramalho was introduced to Reiki in 2008, which sparked her interest in yoga philosophy and energy work. This path led her to Dharamsala in 2013, where she completed her yoga teacher training in Hatha, Ashtanga Vinyasa, and Sivananda Yoga.",
      "Since then, she has continued to deepen her knowledge through a variety of healing modalities, including chakra balancing, sound and crystal healing, Thai massage, and Reiki, becoming a Reiki Master along the way.",
      "Sara’s teaching style is both accessible and playful, rooted in devotion, presence, and a genuine love for the practice. She shares a wide range of disciplines — from dynamic styles like Vinyasa and Ashtanga to more restorative and introspective practices — creating a space where students can explore, connect, and grow at their own pace.",
    ],
    locations: "Alicante, Spain",
    instagram: "_sara_ramalho_",
  },
  {
    slug: "alicia-ruiz",
    name: "Alicia Ruiz",
    photo: `${P}/alicia-ruiz.webp`,
    credentials: ["Over 10 years of teaching experience", "Training in Vinyasa, Hatha, Ashtanga, Iyengar, Restorative & Yin Yoga", "Studies in Ayurvedic Massage (India, 2005)", "Exploration of Tibetan Buddhism & Yoga Therapy", "Inquiry Mentorship Program with Dr. Gabor Maté (Trauma-Informed Approach)"],
    bio: [
      "Alicia Ruiz is a holistic practitioner and yoga teacher with over a decade of experience. Her journey began in India in 2005, where she studied Ayurvedic massage, later expanding into yoga and a wide range of healing arts.",
      "Over the years, she has explored multiple styles of yoga as well as deeper philosophical and therapeutic approaches, including Tibetan Buddhism and yoga therapy. More recently, she completed the Inquiry Mentorship Program with Dr. Gabor Maté, focusing on trauma-informed work and emotional healing.",
      "Alicia offers grounded and compassionate classes that support deep mind–body awareness, inviting students into a space of connection, presence, and inner exploration. She divides her time between Costa Rica and Alicante, sharing her practice internationally.",
    ],
    locations: "Alicante, Spain",
  },
  {
    slug: "vanessa-pique",
    name: "Vanessa Piqué",
    photo: `${P}/vanessa-pique.webp`,
    credentials: ["RYT 500 Yoga Alliance Certified Teacher", "Over 18 years of teaching experience", "International training in Ashtanga & Bikram Yoga (Barcelona)", "Hatha Yoga Training (India)", "Vinyasa Flow Training (Costa Rica)", "Yin Yang Yoga Training (Thailand)", "Advanced studies in Yin Yoga, Breathwork, Energetic Healing & Chakra System", "Background in ballet, figure skating, athletics, aerobics & Pilates"],
    bio: [
      "Vanessa Piqué is an experienced yoga teacher who shares yoga as a path of embodiment, awareness, and self-discovery. Movement has been her language since childhood, evolving through disciplines such as ballet, figure skating, athletics, aerobics, and Pilates.",
      "Her journey has taken her around the world, training in a variety of yoga styles and traditions, and deepening her connection to both the physical and energetic dimensions of the practice. Her time in Thailand sparked a profound interest in Yin Yoga and its relationship with Traditional Chinese Medicine, further expanding her holistic approach.",
      "Vanessa’s classes are playful, exploratory, and deeply embodied, inviting students to reconnect with their inner rhythm and authentic expression. She has taught internationally at festivals, retreats, ecolodges, and teacher trainings, and currently shares most of her work within the La Casa Shambala community.",
      "Her greatest lesson has been learning to fully feel — a truth she gently transmits through her teaching.",
    ],
    locations: "Alicante, Spain & Tenerife, Spain",
    instagram: "vanesshavibrantyogaibiza",
  },
  {
    slug: "nuria-barrera",
    name: "Nuria Barrera",
    photo: `${P}/nuria-barrera.webp`,
    credentials: ["Background in Physiotherapy", "Therapeutic Yoga Training", "Experience in mindful and movement-based practices", "Integration of scientific and holistic approaches to healing"],
    bio: [
      "Nuria Barrera is a passionate yogi from Andalucía who has been living a nomadic lifestyle for the past five years. Her yoga journey began during her studies in Physiotherapy, where she discovered a deep connection between the body, sensitivity, and movement.",
      "Through her training in Therapeutic Yoga, she has been able to merge her scientific knowledge with her spiritual calling, creating a balanced and integrative approach to healing.",
      "Her teaching is grounded, mindful, and guided by care and presence, offering students a safe and supportive space to explore movement, reconnect with their bodies, and cultivate inner awareness.",
    ],
    locations: "Alicante, Spain · Monchique, Portugal · Tenerife, Spain",
  },
  {
    slug: "martina-vonkomerova",
    name: "Martina Vonkomerova",
    photo: `${P}/martina-vonkomerova.webp`,
    credentials: ["500-hour Certified Yoga Teacher", "Teaching since 2016", "Training in Womb Yoga", "Studies in Tao-Tantric Arts", "Focus on Women’s Health & Empowerment"],
    bio: [
      "Martina Vonkomerova is a dedicated yoga teacher who has been sharing her practice since 2016. For her, yoga goes far beyond physical movement — it is a path of expanding awareness, challenging limitations, and deep self-inquiry.",
      "Through the experiences and challenges on the mat, Martina guides students to explore their inner world, question deeply held beliefs, and connect with themselves on a more profound level.",
      "Driven by a deep passion for women’s health and empowerment, she has specialised in Womb Yoga and Tao-Tantric Arts. Martina creates safe, nurturing, and transformative spaces for women to explore healing, growth, and self-expression. Her work focuses on womb healing, cyclical wisdom, embodied intimacy, and reconnecting with feminine energy.",
    ],
    locations: "Monchique, Portugal · Tenerife, Spain · Alicante, Spain",
    instagram: "martina_yohemi",
  },
  {
    slug: "veronica-tardani-coco",
    name: "Veronica Tardani Coco",
    photo: `${P}/veronica-tardani-coco.webp`,
    credentials: ["Yoga Teacher (teaching since 2020)", "Training in Yoga, Yoga Therapy & Ayurveda (Germany & India)", "Focus on Nervous System Regulation & Embodied Practices", "Experience in Meditation, Pranayama, Hatha, Vinyasa & Yin Yoga", "Integration of Mantra Chanting & Sound (Harmonium)"],
    bio: [
      "Veronica Tardani Coco discovered yoga as a lifeline — a path that guided her out of anxiety, depression, and disconnection, and back into presence, balance, and deep inner listening. What began as a personal healing journey naturally evolved into a path of service.",
      "Her teaching is rooted in compassion, embodiment, and a deep understanding of the nervous system. She weaves together yoga philosophy, breathwork, movement, and sound to create spaces that support both grounding and expansion.",
      "Through meditation, pranayama, asana, and mantra, often accompanied by harmonium, Veronica invites students into a direct experience of themselves, beyond expectations or achievement.",
      "Her approach is simple and powerful: yoga is not something to achieve, but something to experience. And in that experience, you are welcome exactly as you are.",
    ],
    locations: "Alicante, Spain · Cádiz, Spain · Monchique, Portugal · Tenerife, Spain",
    instagram: "coco_tardani",
  },
  {
    slug: "justine-galazzo",
    name: "Justine Galazzo",
    photo: `${P}/justine-galazzo.webp`,
    credentials: ["750+ hours of Yoga Teacher Training", "200h Hatha & Vinyasa Yoga", "300h Ashtanga & Vinyasa Yoga", "50h Rocket Yoga Training"],
    bio: [
      "Justine Galazzo is a dedicated yoga teacher whose path has been shaped by extensive training across different traditions and countries. Her teaching blends traditional foundations with mindful alignment and creative movement, always approached with humility and a willingness to keep learning.",
      "Having taught in both India and the West, Justine has worked with students from diverse backgrounds and life paths. Whether in group classes, workshops, or one-to-one sessions, she intends to create a space where students can explore their bodies, breath, and inner landscape with honesty and kindness.",
      "For Justine, yoga is a practice of remembering what truly matters — a path that supports each person in finding their own rhythm, voice, and way of being.",
    ],
    locations: "Tenerife, Spain · Alicante, Spain",
  },
  {
    slug: "andres-meza",
    name: "Andrés Meza",
    photo: `${P}/andres-meza.webp`,
    credentials: ["Yoga Teacher & Teacher Trainer (nearly 10 years of TTC experience)", "Background in Power Yoga & Yin Yoga", "Traditional Yoga Studies in an Ashram in India", "Experience teaching internationally (Europe, Asia & Latin America)", "Director & Teacher at La Casa Shambala (Thailand)"],
    bio: [
      "Andrés Meza is a musician, actor, and yoga teacher who brings a unique and engaging approach to his teaching. His background in the arts deeply influences his classes, creating an experience that is both expressive and grounded.",
      "He combines his training in Power Yoga and Yin Yoga with traditional practices learned during his time living in an ashram in India. Over the past decade, Andrés has been teaching Yoga Teacher Trainings around the world, guiding students across Europe, Asia, and Latin America.",
      "Currently, he serves as Director and Teacher at La Casa Shambala in Thailand, where he leads and facilitates teacher trainings, immersive programs, and workshops. His teaching integrates asana, philosophy, and functional anatomy, weaving together music, depth, playfulness, and a deep respect for the yoga tradition.",
      "Andrés invites students into what he believes is the most meaningful journey of all — the journey within.",
    ],
    locations: "Koh Phangan, Thailand",
    instagram: "andresrompefuego",
  },
  {
    slug: "paula-walsh",
    name: "Paula Walsh",
    photo: `${P}/paula-walsh.webp`,
    credentials: ["E-RYT 500 Yoga Teacher", "Strong foundation in anatomy-informed movement & functional anatomy", "Studies in biomechanics & nervous system awareness", "Focus on embodied and intelligent movement practices"],
    bio: [
      "Paula Walsh is an experienced yoga teacher whose approach is rooted in anatomy-informed movement and embodied practice. Her teaching bridges classical yoga traditions with modern biomechanics, nervous system awareness, and functional anatomy.",
      "She offers intelligent, accessible, and deeply grounding practices that invite students to move with clarity, curiosity, and respect for their individual bodies. Paula is known for creating a safe and supportive space where physical integrity and embodied presence are equally valued.",
      "Her classes encourage students to develop a deeper understanding of their bodies while cultivating awareness, stability, and connection from within.",
    ],
    locations: "Koh Phangan, Thailand",
    instagram: "paulawalshmoonbythesea",
  },
  {
    slug: "giulia-babolin",
    name: "Giulia Babolin",
    photo: `${P}/giulia-babolin.webp`,
    credentials: ["E-RYT 500, RYT 600 & YACEP® Certified (Yoga Alliance)", "200h TTC – Green Yoga India (Goa, 2017)", "300h TTC – AYM, Rishikesh (2018)", "Level 2 AcroYoga International Certified Instructor", "50h Rocket® Yoga Teacher", "Training in Vinyasa, Ashtanga, Aerial, Hatha & Yin Yoga", "Degree in Sport Science", "Teaching since 2017 (international experience: India, Ireland, Spain & online)"],
    bio: [
      "Giulia Babolin is an experienced yoga teacher and movement educator who has been practising since 2014 and teaching since 2017. Her journey has taken her across India, Ireland, Spain, and the online space, sharing yoga in studios, teacher trainings, and through her own digital platform.",
      "With a strong foundation in Sport Science and a deep passion for anatomy and functional alignment, Giulia offers classes that are both dynamic and intelligently structured. Her teaching focuses on creating a safe, effective, and personalised experience, allowing students to explore movement with awareness and precision.",
      "She is known for her energetic and playful Vinyasa-style classes, combining strength, fluidity, and a sense of challenge with a supportive and engaging atmosphere. In 2020, she founded her online platform, Giulia Yoga Studio, and in 2025 became the proud owner of Beyoga Studio in Alicante, where she continues to grow her community.",
    ],
    locations: "Alicante, Spain",
    instagram: "giuliab_yoga",
  },
  {
    slug: "sandra-toscani",
    name: "Sandra Toscani",
    photo: `${P}/sandra-toscani.webp`,
    credentials: ["International Yoga & Breathwork Facilitator", "Dance Therapist & Somatic Movement Coach", "Reiki Master", "Multiple Teacher Trainings across Yoga, Breathwork & Therapeutic Modalities", "Training in Hatha, Vinyasa, Yin, Prenatal & Postnatal Yoga", "Experience in Psychedelic Breathwork & Rebirthing Breathwork"],
    bio: [
      "Sandra is an international yoga and breathwork facilitator, dance therapist, somatic movement coach, and Reiki Master with extensive experience in the field of holistic healing. Her path has been shaped by a wide range of trainings across yoga styles, breathwork modalities, and therapeutic approaches, allowing her to work in a deeply integrative and multidimensional way.",
      "She weaves together practices such as Hatha, Vinyasa, Yin, Prenatal and Postnatal Yoga, breathwork, somatic movement, dance therapy, and energy healing to support physical health, emotional balance, and spiritual connection. Her sessions are both intuitive and grounded, blending structured knowledge with embodied wisdom and a strong, present awareness.",
      "Rooted in compassion and sensitivity, Sandra’s work is deeply trauma-informed, creating safe and supportive spaces for personal exploration, healing, and transformation.",
    ],
    locations: "Koh Phangan, Thailand",
    instagram: "sandragiveslove",
  },
  {
    slug: "marcia-valene",
    name: "Marcia Valene",
    photo: `${P}/marcia-valene.webp`,
    credentials: ["Yoga Health Educator & Yoga Therapist", "Trained in the Sivananda Vedanta Tradition", "Over 10 years of international teaching experience", "Extensive experience leading Teacher Trainings & mentoring teachers", "Trauma-informed approach to yoga and healing", "Specialised in Vinyasa, Hatha, Yin Yoga & Yoga Nidra"],
    bio: [
      "Marcia Valene is a yoga health educator and yoga therapist with over a decade of international teaching experience. Rooted in the Sivananda Vedanta tradition, her work bridges classical yoga with modern therapeutic understanding.",
      "Her teaching is grounded, compassionate, and practical, with a strong focus on supporting students in reconnecting with themselves and their communities. Through her experience leading teacher trainings and mentoring new teachers, Marcia brings clarity and depth to her guidance, always holding a trauma-informed and accessible approach.",
      "She specialises in Vinyasa while also teaching classical Hatha, Yin Yoga, and Yoga Nidra, with a particular emphasis on rest and restoration. Her sessions support students in understanding their nervous system, building stability, and integrating yoga into daily life in a sustainable and meaningful way.",
    ],
    locations: "Alicante, Spain · Cádiz, Spain · Tenerife, Spain",
    instagram: "beinginbliss_yoga",
  },
  {
    slug: "carmen-baena",
    name: "Carmen Baena",
    photo: `${P}/carmen-baena.webp`,
    credentials: ["Integral Hatha Yoga Teacher Training (2019)", "Tao Flow (Hatha & Qigong Integration)", "Experience in Breathwork & Sound Healing", "International teaching experience across Costa Rica, Hong Kong, Bali & Dominican Republic", "Experience teaching diverse groups, including adaptive yoga"],
    bio: [
      "Carmen Baena is an international yoga teacher whose journey has taken her across different cultures and healing environments around the world. She began teaching in 2015 at Farm of Life in Costa Rica, where she shared Tao Flow — a practice blending Hatha Yoga and Qigong.",
      "After completing her Integral Hatha Yoga training in 2019, she expanded her teaching internationally, working in Hong Kong with both general and adaptive groups. Her path continued through Bali, where she taught in renowned spaces such as Balila Beach Resort, Bali Silent Retreat, and the Bali Spirit Festival.",
      "In the following years, Carmen deepened her role as both teacher and healer, returning to Costa Rica and later moving into leadership roles in the wellness industry. In 2023, she supervised and trained staff in Yoga, Breathwork, and Sound Healing at a luxury resort in the Dominican Republic.",
      "Her teaching is shaped by a global perspective, blending movement, breath, and energy work to create transformative and inclusive experiences.",
    ],
    locations: "Alicante, Spain",
    instagram: "carmensounds",
  },
  {
    slug: "izabella-soko",
    name: "Izabella Soko",
    photo: `${P}/izabella-soko.webp`,
    credentials: ["Over 10 years of international teaching experience", "300h YTT in Hatha & Ashtanga Yoga (Rishikesh, India)", "220h Kundalini Yoga Training (Toronto, Canada)", "Studies in Breathwork, Meditation, Philosophy & Subtle Body Practices", "Specialised in Pranayama, Breathwork & Nervous System Healing", "Leadership Coach"],
    bio: [
      "Izabella Soko is a dedicated yoga teacher with over a decade of international experience, offering a practice that goes far beyond movement into self-inquiry, healing, and transformation. Yoga became her path of returning to the body, the breath, and inner truth — a journey she now shares to support others in reconnecting with their strength, presence, and inner wisdom.",
      "Her teaching blends ancient yogic traditions with modern science, with a strong focus on breathwork, pranayama, and nervous system regulation. Through her integrative approach, she creates spaces that support both deep inner work and grounded transformation.",
      "Alongside her work as a yoga teacher, Izabella is also a leadership coach, guiding individuals towards greater clarity, resilience, and aligned action. Inspired by the belief that self-understanding is the beginning of wisdom, she invites students to soften, grow, and return home to themselves.",
    ],
    locations: "Monchique, Portugal",
    instagram: "izabellasoko",
  },
  {
    slug: "audrey-kosnar",
    name: "Audrey Kosnar",
    photo: `${P}/audrey-kosnar.webp`,
    credentials: ["Yoga Teacher (teaching since 2018)", "200h Yoga Teacher Training (Dubai)", "100h Ashtanga Yoga Training (India)", "300h Holistic Yoga Training (Spain)", "Training rooted in traditional Indian lineage", "Specialised in Yin, Vinyasa & Hatha Yoga"],
    bio: [
      "Audrey Kosnar began her yoga journey over 14 years ago in London, where her first experience with yoga deeply moved her. Inspired by her Indian teacher’s grace, softness, and presence, she discovered a sense of inner harmony that profoundly impacted both her body and soul.",
      "This experience sparked a deep calling to share yoga with others. Audrey believes that in today’s fast-paced world, where mental health is increasingly challenged, yoga offers a powerful pathway towards balance, clarity, and compassion.",
      "Her teaching is rooted in both traditional lineage and a holistic approach to well-being. Through practices such as Yin, Vinyasa, and Hatha Yoga, she creates nurturing and accessible spaces where students can reconnect with themselves and explore the transformative potential of yoga.",
      "Guided by the belief that “when the power of love overcomes the love of power, the world will know peace,” Audrey brings warmth, intention, and heart into every class she shares.",
    ],
    locations: "Arafo, Tenerife",
  },
  {
    slug: "mariana",
    name: "Mariana",
    photo: `${P}/mariana.webp`,
    credentials: ["E-RYT 500 & YACEP® Certified (Yoga Alliance)", "200h Ashtanga Yoga Training (India)", "300h Hatha & Vinyasa Yoga Training (India)", "Tantra Yoga Training (Shri Kali Ashram, India)", "Intensive Iyengar Training (Himalayan Iyengar Yoga Centre, India)", "Vipassana Practitioner", "Studies in Ayurveda-based Therapies, Integrative Reiki, Aromatherapy & Holistic Psychotherapy"],
    bio: [
      "Mariana is an experienced yoga teacher and holistic practitioner devoted to supporting deep transformation and healing. Her path has been shaped by extensive studies in India, where she trained in Ashtanga, Hatha, and Vinyasa Yoga, as well as Tantra and Iyengar traditions, and deepened her personal practice through Vipassana meditation.",
      "Her work integrates yoga with holistic and therapeutic approaches, including Ayurveda-based treatments such as Abhyanga, as well as Reiki, aromatherapy, and holistic psychotherapy. With a current focus on trauma release and emotional well-being, Mariana supports students in reconnecting with the body’s innate capacity to heal and restore balance.",
      "Through her teaching, she creates safe and meaningful spaces for personal growth, guiding students with sensitivity, depth, and care. She shares her work through retreats, workshops, and Yoga Alliance certified trainings.",
    ],
    locations: "La Finca, Tenerife",
    languages: "English, Portuguese, Spanish",
    instagram: "marianadakini",
  },
  {
    slug: "fiona-caitlin-bringmann",
    name: "Fiona Caitlin Bringmann",
    photo: `${P}/fiona-caitlin-bringmann.webp`,
    credentials: ["Yoga Teacher (teaching since 2016)", "200h Yoga Teacher Training (Spain)", "300h Yoga Teacher Training (Rishikesh, India)", "Training across Europe & India", "Experience teaching Hatha, Vinyasa, Yin, Restorative, Aerial, Yin Yang & Yoga Nidra"],
    bio: [
      "Fiona Caitlin Bringmann is a passionate yoga teacher who has been sharing her practice since 2016. Yoga has been a grounding and transformative path in her life, supporting her through both challenges and personal growth while deepening her connection with herself and the world around her.",
      "Her teaching embraces a wide range of styles, creating balanced and nourishing experiences that invite both movement and stillness. Fiona’s approach is gentle yet intentional, guiding students to reconnect with their essence through awareness, presence, and embodied practice.",
      "Inspired by the wisdom of the Bhagavad Gita, she encourages her students to enjoy the journey, cultivating softness, lightness, and presence both on and off the mat.",
    ],
    locations: "La Finca, Tenerife",
    instagram: "flowfulform",
  },
  {
    slug: "puneeth-muralikumar",
    name: "Puneeth Muralikumar",
    photo: `${P}/puneeth-muralikumar.webp`,
    credentials: ["Over 10 years of teaching experience", "900+ hours of Yoga Teacher Training", "Certified by the Ministry of AYUSH (India)", "Vipassana Practitioner", "Initiated in Isha Foundation teachings (Sadhguru)", "Specialised in Hatha Yoga, Ashtanga Yoga & Yoga Philosophy"],
    bio: [
      "Puneeth Muralikumar is a dedicated yoga teacher whose journey began during a time of personal struggle, when yoga became a source of clarity, direction, and purpose. Through his own experience, he found answers to deep questions and a path back to himself — a transformation that inspired him to share yoga with others.",
      "With over a decade of teaching experience, Puneeth approaches yoga as a discipline that goes far beyond the physical practice. His teachings are rooted in traditional yogic philosophy, inviting students to explore the deeper dimensions of the path with sincerity and commitment.",
      "He integrates Hatha and Ashtanga Yoga with a strong emphasis on philosophy, meditation, and self-inquiry, creating a space for authentic inner work and transformation. Guided by the essence of “Atha yogānuśāsanam” — now, the discipline of yoga begins, he encourages students to step into the practice with openness, respect, and dedication.",
    ],
    locations: "Koh Phangan, Thailand",
    instagram: "Traditional_being",
  },
  {
    slug: "elena-gomez",
    name: "Elena Gomez",
    photo: `${P}/elena-gomez.webp`,
    credentials: ["500-hour Certified Yoga Teacher", "Over 15 years of personal practice", "Over 10 years of teaching experience", "Training in Thailand & India", "Strong foundation in Hatha, Vinyasa & Advanced Ashtanga Yoga", "Certifications in Pranayama, Meditation, Mindfulness & Body Alignment", "Experience leading classes, retreats & 200h Teacher Trainings"],
    bio: [
      "Elena Gomez is a Spanish yoga teacher with a deep and transformative connection to the practice. After a successful career in marketing and finance, she chose to follow her true calling and dedicate her life to yoga — a path that profoundly impacted her on physical, mental, and energetic levels.",
      "With extensive experience in both practice and teaching, Elena offers a dynamic and integrative approach that combines strength, awareness, and breath. She teaches a wide range of styles, including Vinyasa, Hatha, Ashtanga, Power, and Restorative Yoga, always weaving in pranayama and mindful presence.",
      "As a teacher trainer and retreat facilitator, she shares not only the physical aspects of yoga but also its philosophy and deeper essence, guiding students towards a more conscious and balanced way of living. Rooted in experience and led by heart, her mission is to inspire others to reconnect with themselves and live with presence, balance, and love.",
    ],
    locations: "Koh Phangan, Thailand",
    instagram: "elen_yoga_paradise",
  },
  {
    slug: "angie-tellarini",
    name: "Angie Tellarini",
    photo: `${P}/angie-tellarini.webp`,
    credentials: ["E-RYT 500 (Experienced Registered Yoga Teacher)", "Over 13 years of teaching experience", "Degree in Choreographic Composition in Dance-Theatre", "Pilates Instructor", "Thai Massage Therapist", "Extensive training in Hatha Yoga, Vinyasa Flow, Ashtanga & Restorative Yoga", "International teaching experience in Argentina, Switzerland & Spain", "Experience leading yoga classes, workshops, retreats & teacher trainings"],
    bio: [
      "Ayelen Micaela Tellarini Fernández is an experienced yoga teacher, movement educator, Pilates instructor, and Thai massage therapist with over 13 years of teaching experience. Originally from Argentina, she holds a degree in Choreographic Composition in Dance-Theatre and has dedicated her career to exploring the connection between movement, body awareness, and holistic wellbeing. Her background as a professional dancer and movement practitioner has shaped a teaching style that combines technical knowledge, creativity, and mindful awareness.",
      "With extensive experience teaching internationally in Argentina, Switzerland, and Spain, Ayelen offers a balanced and integrative approach that blends traditional yoga teachings with biomechanics and conscious movement. She teaches a variety of styles including Hatha Yoga, Vinyasa Flow, Ashtanga, and Restorative Yoga, creating accessible and supportive spaces for students of all levels.",
      "As a teacher, retreat facilitator, and teacher trainer, Ayelen is passionate about empowering students to deepen their practice, cultivate self-awareness, and develop confidence both on and off the mat. Her mission is to help others build a sustainable and meaningful relationship with yoga through curiosity, presence, and mindful movement.",
    ],
    locations: "Arafo, Spain",
    instagram: "angie.abhyasayoga",
  },
  {
    slug: "kimberley-snape",
    name: "Kimberley Snape",
    photo: `${P}/kimberley-snape.webp`,
    credentials: ["500-Hour Yoga Teacher Training", "200-Hour Online YTTC – Your Yoga Flow", "300-Hour YTTC – Himalayan Yoga Association, Rishikesh, India", "Training includes Shatkarma, Pranayama, Meditation, Anatomy, Ayurveda, Yoga Therapy", "Hatha Yoga & Ashtanga Vinyasa", "Alignment & Adjustment", "Yoga Philosophy & Teaching Methodology", "Background in Track & Field"],
    bio: [
      "Kimberley Snape is a dedicated yoga teacher with over eight years of practice and 500 hours of Yoga Teacher Training. Growing up immersed in Thai culture, she was introduced to meditation and mindfulness from an early age, and her background in track and field naturally led her toward a consistent asana practice, where she discovered a deeper connection between movement, breath, and consciousness.",
      "Her studies in India further expanded her practice and understanding of yogic philosophy and Ayurveda, deepening the foundation she now brings to her teaching. Drawing from her Hatha and Ashtanga training, Kimberley guides students through intentional, creative sequences with a strong focus on breath, alignment, and dristi, leading practitioners toward deeper states of concentration and surrender.",
      "As a teacher, Kimberley is passionate about helping students build a steady, embodied practice, one rooted in presence, discipline, and a genuine connection between body, breath, and mind.",
    ],
    locations: "Koh Phangan, Thailand",
    instagram: "kiwi.kimberley",
  },
];

/** Teachers whose "Teaching Locations" mention a venue keyword (e.g. "Cádiz", "Tenerife"). */
export function teachersFor(keywords: string[]): ShambalaTeacher[] {
  return SHAMBALA_TEACHERS.filter((t) => keywords.some((k) => t.locations.toLowerCase().includes(k.toLowerCase())));
}
