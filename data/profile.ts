import type { InfoCard, JourneyPoint, Profile, StatItem } from "@/types";

export const profile: Profile = {
  name: "Emily Chan-Sato",
  firstName: "Emily",
  location: "West Vancouver, BC",
  email: "emilychansato@gmail.com",
  phone: "778-883-1673",
  taglines: [
    "Grade 11 Student",
    "Youth Leader",
    "National Karate Athlete",
    "Team Canada Member",
    "Oratory Award Winner",
  ],
  summary:
    "Motivated student with 1,300+ hours of paid work experience, able to handle tasks with minimal oversight, a great multitasker and skilled in time management. Strong written and spoken communication skills and the ability to perform effectively in fast-paced environments.",
  longBio: [
    "Emily is a Grade 11 student at Sentinel Secondary School in West Vancouver. She's been on the Canadian National Karate Team since 2022 and became a three-time national champion in 2026. Alongside that, she's put in over 1,300 hours of paid work — currently as a Youth Leader at Hollyburn Country Club, and before that in a restaurant kitchen at Ancora Ambleside.",
    "She's fluent in Japanese, types 80+ words per minute, and is learning Mandarin in her spare time. In 2026 she was a finalist at Prosper Vancouver and won the $2,500 JABC Oratory and Presentation Skills Award for public speaking.",
  ],
  currentFocus: "Grade 11 coursework, national karate training, and leading at Hollyburn Country Club.",
  resumeUrl: "/resume/emily-chan-sato-resume.pdf",
  avatarInitials: "EC",
};

export const journey: JourneyPoint[] = [
  {
    year: "2018",
    title: "First Canada Open Title",
    description: "Won her first Canada Open Championship in Richmond, BC — the start of a run that came back four more times.",
  },
  {
    year: "2022",
    title: "Made Team Canada",
    description:
      "Joined the Canadian National Karate Team, won her first National Championship in St. John's, NL, medalled bronze at the PKF Junior Pan American Championships in Mexico City, and started at Ancora Ambleside.",
  },
  {
    year: "2023",
    title: "Double Gold at BC Winter Games",
    description: "Won two golds at the BC Winter Games in Vernon and made Honour Roll for the first time.",
  },
  {
    year: "2024",
    title: "Started at Hollyburn Country Club",
    description: "Took on the Youth Leader role at Hollyburn Country Club, looking after kids under 12 day to day.",
  },
  {
    year: "2025",
    title: "Second National Title",
    description: "Won her second National Championship in Richmond, BC, and placed 5th at the PKF Junior Pan American Championships in Asunción, Paraguay.",
  },
  {
    year: "2026",
    title: "Third National Title & Oratory Award",
    description:
      "Won a third National Championship in Edmonton, Alberta, was a finalist at Prosper Vancouver, and won the $2,500 JABC Oratory and Presentation Skills Award.",
  },
];

export const stats: StatItem[] = [
  { label: "National Medals", value: 5, suffix: "x" },
  { label: "National Championships", value: 3, suffix: "x" },
  { label: "Years on Team Canada", value: 5, suffix: "" },
  { label: "Typing Speed", value: 80, suffix: " WPM" },
];

export const infoCards: InfoCard[] = [
  { icon: "MapPin", label: "Location", value: "West Vancouver, BC" },
  { icon: "GraduationCap", label: "Education", value: "Grade 11, Sentinel Secondary" },
  { icon: "Languages", label: "Languages", value: "English · Japanese · Mandarin (learning)" },
  { icon: "Heart", label: "Interests", value: "Reading, soccer, skiing, cooking" },
  { icon: "Target", label: "Current Focus", value: "Grade 11 + national karate training" },
];
