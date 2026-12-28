export interface TestimonialItem {
  name: string;
  role: string;
  location: string;
  quote: string;
  avatar: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Sarah M.",
    role: "Parent",
    location: "United Kingdom",
    quote:
      "My children have made wonderful progress in Quran reading. The lessons are engaging, and the teacher explains everything with patience and care. I highly recommend this academy.",
    avatar: "/images/avatar-sarah.webp",
  },
  {
    name: "Ahmed K.",
    role: "Adult Student",
    location: "Canada",
    quote:
      "The flexible online classes make learning the Quran easy alongside my busy schedule. I have improved my pronunciation and gained more confidence in recitation.",
    avatar: "/images/avatar-ahmed.webp",
  },
  {
    name: "Ayesha R.",
    role: "Parent",
    location: "United States",
    quote:
      "A great learning experience for my daughter. Her teacher is kind, supportive, and attentive to her progress. We appreciate the personalized teaching approach.",
    avatar: "/images/avatar-ayesha.webp",
  },
  {
    name: "Muhammad A.",
    role: "Parent",
    location: "Australia",
    quote:
      "Ayat Online Quran Academy has made Quran learning enjoyable and convenient for my son. His reading has improved, and he looks forward to every lesson.",
    avatar: "/images/avatar-muhammad.webp",
  },
  {
    name: "Fatima S.",
    role: "Adult Student",
    location: "United Arab Emirates",
    quote:
      "I always wanted to improve my Quran recitation with proper Tajweed. The online lessons are easy to follow, and the teacher explains each rule clearly.",
    avatar: "/images/avatar-fatima.webp",
  },
];
