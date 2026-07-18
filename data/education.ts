import type { CertificationEntry, EducationEntry } from "@/types";

export const education: EducationEntry[] = [
  {
    id: "sentinel",
    school: "Sentinel Secondary School",
    credential: "Incoming Grade 12, Currently Attending",
    location: "West Vancouver, BC",
    startDate: "2021",
    endDate: "Present",
    description: "Balancing a full course load with national-level athletic training and part-time work.",
    achievements: ["Honour Roll Student (2022 – 2026)"],
  },
];

export const certifications: CertificationEntry[] = [
  {
    id: "first-aid",
    name: "First Aid Training",
    provider: "",
    date: "Certified",
    description: "Certified in essential first aid and emergency response.",
  },
  {
    id: "swimming",
    name: "Red Cross Swimming Certification",
    provider: "Canadian Red Cross",
    date: "All 10 Levels Completed",
    description: "Completed the full ten-level Red Cross Swimming Certification program.",
  },
];
