import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "communication",
    title: "Communication & Languages",
    icon: "MessageCircle",
    skills: [
      { name: "English", level: 100, years: 16, description: "Native fluency, written and spoken." },
      { name: "Japanese", level: 92, years: 12, description: "Fluent in conversation, reading, and writing." },
      { name: "Mandarin Chinese", level: 30, years: 1, description: "Currently learning as a personal interest." },
      { name: "Public Speaking", level: 90, years: 5, description: "Won the $2,500 JABC Oratory and Presentation Skills Award in 2026." },
    ],
  },
  {
    id: "tools",
    title: "Digital & Office Tools",
    icon: "LayoutGrid",
    skills: [
      { name: "Typing Speed (80+ WPM)", level: 82, years: 5, description: "Types over 80 words per minute." },
      { name: "Microsoft Office", level: 85, years: 5, description: "Word, Excel, and PowerPoint for schoolwork and events." },
      { name: "Google Workspace", level: 90, years: 5, description: "Docs, Sheets, and Slides for collaborative work." },
    ],
  },
  {
    id: "leadership",
    title: "Leadership & Service",
    icon: "Users",
    skills: [
      { name: "Childcare & Youth Mentorship", level: 90, years: 2, description: "Day-to-day care and engagement for children under 12." },
      { name: "Parent & Client Communication", level: 88, years: 2, description: "Keeping parents informed and involved as a trusted point of contact." },
      { name: "Team & Peer Leadership", level: 82, years: 5, description: "Assisting classes and mentoring newer students at the karate academy." },
    ],
  },
  {
    id: "training",
    title: "Certifications & Training",
    icon: "ShieldCheck",
    skills: [
      { name: "First Aid Training", level: 100, years: 1, description: "Certified in First Aid Training." },
      { name: "Red Cross Swimming (All 10 Levels)", level: 100, years: 8, description: "Completed all ten levels of Red Cross Swimming Certification." },
      { name: "National-Level Athletic Discipline", level: 95, years: 4, description: "Elite training regimen required to compete at a national level." },
    ],
  },
];
