export interface CourseItem {
  id: string;
  title: string;
  category: "quran" | "islamic" | "language" | "school";
  categoryLabel: string;
  categoryHref: string;
  level: string;
  format: string;
  shortDescription: string;
  fullDescription: string;
  outcomes: string[];
  image: string;
  alt: string;
}

export const COURSES: CourseItem[] = [
  {
    id: "noorani-qaida",
    title: "Basic Noorani Qaida",
    category: "quran",
    categoryLabel: "Quran Courses",
    categoryHref: "/quran-courses",
    level: "Beginners & Kids",
    format: "1-on-1 Live",
    shortDescription:
      "Arabic letters, makharij pronunciation, and foundational reading skills designed for beginners of all ages.",
    fullDescription:
      "Our Basic Noorani Qaida course builds a rock-solid foundation in Arabic letter recognition, articulation points (Makharij), Harakaat, Tanween, Madd, and joining letters so children and adult beginners transition smoothly to reading the Holy Quran.",
    outcomes: [
      "Recognize and pronounce all 28 Arabic letters accurately",
      "Master vowel signs (Fatha, Kasra, Damma) and Sukoon",
      "Read joined Arabic words fluently without hesitation",
    ],
    image: "/images/course-qaida.webp",
    alt: "Student learning Basic Noorani Qaida Arabic letters online with a Quran tutor",
  },
  {
    id: "tajweed",
    title: "Quran Reading with Tajweed",
    category: "quran",
    categoryLabel: "Quran Courses",
    categoryHref: "/quran-courses",
    level: "All Levels",
    format: "1-on-1 Live",
    shortDescription:
      "Improve recitation fluency with proper pronunciation, essential Tajweed rules, and live teacher correction.",
    fullDescription:
      "Learn to recite the Holy Quran with clarity, beauty, and accuracy. Your dedicated tutor guides you through Makharij, Noon Sakinah & Tanween, Meem Sakinah, Qalqalah, Madd, and Waqf rules through practical recitation.",
    outcomes: [
      "Eliminate common pronunciation mistakes in daily recitation",
      "Apply Tajweed rules naturally while reading any Surah",
      "Build rhythmic fluency and confidence in Salah recitation",
    ],
    image: "/images/course-tajweed.webp",
    alt: "Online Quran Reading with Tajweed class with live teacher feedback",
  },
  {
    id: "tafseer",
    title: "Quran Translation & Tafseer",
    category: "quran",
    categoryLabel: "Quran Courses",
    categoryHref: "/quran-courses",
    level: "Youth & Adults",
    format: "1-on-1 Live",
    shortDescription:
      "Understand the word-by-word meanings of the Holy Quran and apply its timeless guidance in daily life.",
    fullDescription:
      "Go beyond recitation to comprehension. Our qualified scholars walk you through literal translation, historical context (Asbab al-Nuzul), and classical Tafseer so every verse resonates in your daily worship and character.",
    outcomes: [
      "Understand core Quranic vocabulary and recurring themes",
      "Connect historical context to modern everyday decisions",
      "Deepen focus and khushu during daily prayers",
    ],
    image: "/images/course-tafseer.webp",
    alt: "Adult learner studying Quran Translation and Tafseer online",
  },
  {
    id: "hifz",
    title: "Quran Memorization (Hifz)",
    category: "quran",
    categoryLabel: "Quran Courses",
    categoryHref: "/quran-courses",
    level: "Kids & Adults",
    format: "1-on-1 Live",
    shortDescription:
      "Memorize the Holy Quran through structured Sabaq, Sabqi, and Manzil revision plans for lasting retention.",
    fullDescription:
      "Whether memorizing selected Surahs or completing full Hifz-ul-Quran, our structured three-tier method (new lesson, recent revision, and cumulative Manzil) ensures strong, long-term retention with zero burnout.",
    outcomes: [
      "Structured daily Sabaq, Sabqi, and Manzil tracking",
      "Weekly retention assessments and parent progress reports",
      "Tajweed-accurate memorization from day one",
    ],
    image: "/images/course-hifz.webp",
    alt: "Student memorizing the Holy Quran in a structured online Hifz class",
  },
  {
    id: "ijazah",
    title: "Advanced Tajweed & Ijazah Program",
    category: "quran",
    categoryLabel: "Quran Courses",
    categoryHref: "/quran-courses",
    level: "Advanced",
    format: "1-on-1 Scholar",
    shortDescription:
      "Master advanced Tajweed theory and complete full-Quran recitation with certified teachers for Ijazah.",
    fullDescription:
      "Designed for proficient reciters and Huffaz seeking formal certification. Study classical Tajweed texts (such as Al-Jazariyyah) and recite the entire Quran to an Ijazah-certified teacher.",
    outcomes: [
      "Refine subtle Sifaat and Madd nuances across every Juz",
      "Receive line-by-line evaluation from certified Qaris",
      "Prepare for formal Ijazah in Quran recitation",
    ],
    image: "/images/course-ijazah.webp",
    alt: "Advanced Tajweed and Ijazah preparation session with a certified Qari",
  },
  {
    id: "basic-islamic-education",
    title: "Basic Islamic Education",
    category: "islamic",
    categoryLabel: "Islamic Studies",
    categoryHref: "/islamic-studies",
    level: "Kids & Beginners",
    format: "1-on-1 Live",
    shortDescription:
      "Essential Islamic beliefs (Aqeedah), Five Pillars, Six Kalimas, and daily values in engaging lessons.",
    fullDescription:
      "A comprehensive foundation in Islam for children and new Muslims. Students learn the Articles of Faith, the Five Pillars, the Six Kalimas, prophets' stories, and practical Islamic living.",
    outcomes: [
      "Understand the Pillars of Islam and Iman clearly",
      "Memorize the Six Kalimas with meaning",
      "Build pride and confidence in Muslim identity",
    ],
    image: "/images/course-islamic.webp",
    alt: "Children learning Basic Islamic Education online",
  },
  {
    id: "namaz-wuzu",
    title: "Complete Namaz & Wuzu Guide",
    category: "islamic",
    categoryLabel: "Islamic Studies",
    categoryHref: "/islamic-studies",
    level: "All Ages",
    format: "1-on-1 Live",
    shortDescription:
      "Step-by-step mastery of Wuzu, Ghusl, and the five daily prayers with accurate Arabic supplications.",
    fullDescription:
      "Practical, demonstration-led lessons covering every posture and recitation in Salah—from Takbir to Tasleem—alongside Wuzu steps, prayer timings, and common mistakes to avoid.",
    outcomes: [
      "Perform Wuzu and Tayammum correctly",
      "Recite Sana, Tashahhud, Durood, and Qunoot accurately",
      "Establish consistent daily prayer habits",
    ],
    image: "/images/course-namaz.webp",
    alt: "Online step-by-step Namaz and Wuzu guide for kids and adults",
  },
  {
    id: "masnoon-duas",
    title: "Masnoon Duas & Daily Adhkar",
    category: "islamic",
    categoryLabel: "Islamic Studies",
    categoryHref: "/islamic-studies",
    level: "Kids & Families",
    format: "1-on-1 Live",
    shortDescription:
      "Memorize authentic daily supplications with meanings and learn when to recite them throughout the day.",
    fullDescription:
      "Help children and adults weave Sunnah remembrance into everyday routines—waking up, eating, traveling, entering the masjid, and sleeping—complete with Arabic pronunciation and English meaning.",
    outcomes: [
      "Memorize 30+ authentic Masnoon Duas with meanings",
      "Practice morning and evening Adhkar consistently",
      "Apply Sunnah etiquette in daily family life",
    ],
    image: "/images/course-duas.webp",
    alt: "Learning Masnoon Duas and Daily Adhkar with translation",
  },
  {
    id: "40-ahadith",
    title: "40 Ahadith for Kids",
    category: "islamic",
    categoryLabel: "Islamic Studies",
    categoryHref: "/islamic-studies",
    level: "Ages 6–15",
    format: "1-on-1 Live",
    shortDescription:
      "Memorize 40 short, memorable Hadiths with simple explanations that nurture kindness, honesty, and respect.",
    fullDescription:
      "Carefully selected short Prophetic traditions tailored for young minds. Each Hadith is taught with its Arabic text, clear translation, and real-life stories children can apply at school and home.",
    outcomes: [
      "Memorize 40 short, authentic Hadiths",
      "Understand core ethics: truthfulness, kindness, and gratitude",
      "Connect Prophetic wisdom to everyday school situations",
    ],
    image: "/images/islamic-hadith.webp",
    alt: "40 Ahadith for Kids online Islamic studies course",
  },
  {
    id: "seerat-un-nabi",
    title: "Seerat-un-Nabi Course",
    category: "islamic",
    categoryLabel: "Islamic Studies",
    categoryHref: "/islamic-studies",
    level: "All Ages",
    format: "1-on-1 Live",
    shortDescription:
      "Explore the life, character, and timeless lessons of Prophet Muhammad (peace be upon him).",
    fullDescription:
      "Journey through the Makkan and Madinan eras of the Seerah. Students discover the mercy, patience, leadership, and compassion of the Prophet (peace be upon him) through engaging storytelling.",
    outcomes: [
      "Know key milestones from Makkah to Madinah",
      "Draw practical lessons in patience, mercy, and integrity",
      "Develop heartfelt love for the Sunnah",
    ],
    image: "/images/islamic-seerah.webp",
    alt: "Seerat-un-Nabi online course exploring the life of Prophet Muhammad",
  },
  {
    id: "islamic-manners",
    title: "Islamic Manners & Etiquette",
    category: "islamic",
    categoryLabel: "Islamic Studies",
    categoryHref: "/islamic-studies",
    level: "Kids & Teens",
    format: "1-on-1 Live",
    shortDescription:
      "Practical Adab and Akhlaq lessons teaching respect for parents, honesty, generosity, and good character.",
    fullDescription:
      "Character-building classes grounded in Quran and Sunnah, covering respect for parents and elders, truthfulness, speech etiquette, cleanliness, and digital-age responsibility.",
    outcomes: [
      "Practice respectful communication with parents and peers",
      "Build habits of honesty, sharing, and gratitude",
      "Understand Islamic etiquette in social settings",
    ],
    image: "/images/islamic-manners.webp",
    alt: "Islamic Manners and Etiquette classes for children",
  },
  {
    id: "dars-e-nizami",
    title: "Dars-e-Nizami Studies",
    category: "islamic",
    categoryLabel: "Islamic Studies",
    categoryHref: "/islamic-studies",
    level: "Youth & Adults",
    format: "1-on-1 Scholar",
    shortDescription:
      "Structured classical Islamic scholarship covering Fiqh, Hadith, Usool, and Arabic grammar.",
    fullDescription:
      "For dedicated students seeking deeper classical Islamic sciences—including Fiqh, Hadith, Tafseer, Sarf, and Nahw—taught systematically by qualified scholars.",
    outcomes: [
      "Build structured literacy in classical Islamic sciences",
      "Study foundational Fiqh and Hadith texts with a scholar",
      "Progress through modular levels at a sustainable pace",
    ],
    image: "/images/islamic-dars.webp",
    alt: "Dars-e-Nizami classical Islamic scholarship online",
  },
  {
    id: "quranic-arabic",
    title: "Quranic Arabic & Grammar",
    category: "language",
    categoryLabel: "Language Courses",
    categoryHref: "/language-courses",
    level: "Beginners to Intermediate",
    format: "1-on-1 Live",
    shortDescription:
      "Learn Quranic vocabulary, Sarf, and Nahw sentence structure to understand the Quran directly.",
    fullDescription:
      "Unlock the language of the Quran. Our Quranic Arabic course focuses on high-frequency Quranic vocabulary, root-word patterns, and essential Arabic grammar so you understand verses as you recite them.",
    outcomes: [
      "Recognize high-frequency Quranic words and root patterns",
      "Understand foundational Arabic grammar (Nahw & Sarf)",
      "Read and comprehend short Surahs directly in Arabic",
    ],
    image: "/images/lang-arabic.webp",
    alt: "Quranic Arabic and Grammar online language course",
  },
  {
    id: "urdu-course",
    title: "Urdu Speaking & Writing",
    category: "language",
    categoryLabel: "Language Courses",
    categoryHref: "/language-courses",
    level: "Kids & Adults",
    format: "1-on-1 Live",
    shortDescription:
      "Develop fluent Urdu reading, writing, and conversational speaking skills for heritage learners.",
    fullDescription:
      "Ideal for diaspora families in the UK, US, Canada, and Australia who want their children to speak, read, and write Urdu confidently with family and grandparents.",
    outcomes: [
      "Speak everyday conversational Urdu with confidence",
      "Read and write Urdu script clearly",
      "Build vocabulary through interactive stories and dialogues",
    ],
    image: "/images/lang-urdu.webp",
    alt: "Urdu Speaking and Writing online lessons for diaspora families",
  },
  {
    id: "school-curriculum",
    title: "School Curriculum Tutoring (Nursery–Grade 8)",
    category: "school",
    categoryLabel: "School Tutoring",
    categoryHref: "/school-tutoring",
    level: "Nursery – Grade 8",
    format: "1-on-1 Live",
    shortDescription:
      "Personalized academic tutoring across core school subjects to build strong foundations and study habits.",
    fullDescription:
      "One-on-one academic support aligned with your child's school curriculum from Nursery to Grade 8, helping students grasp core concepts and gain classroom confidence.",
    outcomes: [
      "Stay ahead of school syllabus topics week by week",
      "Build organized study and note-taking habits",
      "Receive regular parent progress updates",
    ],
    image: "/images/school-1.webp",
    alt: "Online School Curriculum Tutoring for Nursery to Grade 8",
  },
  {
    id: "math-science",
    title: "Mathematics & Science Tutoring",
    category: "school",
    categoryLabel: "School Tutoring",
    categoryHref: "/school-tutoring",
    level: "Grades 1–8",
    format: "1-on-1 Live",
    shortDescription:
      "Build strong concepts in Math and Science through clear explanations, worked examples, and guided practice.",
    fullDescription:
      "Step-by-step concept mastery in Mathematics and Science. Tutors break down challenging topics into intuitive visual steps and guided problem-solving.",
    outcomes: [
      "Master arithmetic, fractions, algebra, and geometry",
      "Understand core science principles with practical examples",
      "Boost test scores and problem-solving speed",
    ],
    image: "/images/school-2.webp",
    alt: "Mathematics and Science 1-on-1 online tutoring",
  },
  {
    id: "homework-exam",
    title: "School Homework & Exam Prep",
    category: "school",
    categoryLabel: "School Tutoring",
    categoryHref: "/school-tutoring",
    level: "Grades 1–8",
    format: "1-on-1 Live",
    shortDescription:
      "Reliable daily homework support, weekly quizzes, and focused exam revision for confident results.",
    fullDescription:
      "Take the stress out of daily homework and upcoming exams. Tutors help students complete assignments independently while reinforcing weak areas with weekly quizzes.",
    outcomes: [
      "Complete school assignments accurately and on time",
      "Practice with weekly concept quizzes and past papers",
      "Develop independent, confident learning habits",
    ],
    image: "/images/school-3.webp",
    alt: "Online school homework support and exam preparation",
  },
];

export const COURSE_PILLARS = [
  { key: "quran", label: "Quran Courses", href: "/quran-courses" },
  { key: "islamic", label: "Islamic Studies", href: "/islamic-studies" },
  { key: "language", label: "Language Courses", href: "/language-courses" },
  { key: "school", label: "School Tutoring", href: "/school-tutoring" },
] as const;
