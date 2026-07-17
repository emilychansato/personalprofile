import type { ExperienceEntry } from "@/types";

export const experience: ExperienceEntry[] = [
  {
    id: "hollyburn",
    role: "Youth Leader",
    organization: "Hollyburn Country Club",
    location: "West Vancouver, BC",
    startDate: "Feb 2024",
    endDate: "Current",
    description: "Looks after kids under 12 in a fast-paced club environment.",
    achievements: [
      "Ensures a safe, fun environment for children under 12 by monitoring and engaging with them",
      "Communicates clearly with parents to inform them and provide great service",
      "Manages responsibilities while maintaining safety, organization, and professionalism",
    ],
    tags: ["Childcare", "Communication", "Leadership"],
  },
  {
    id: "ancora",
    role: "Dishwasher & Food Prep",
    organization: "Ancora Ambleside",
    location: "West Vancouver, BC",
    startDate: "Aug 2022",
    endDate: "Aug 2023",
    description: "Worked 8-hour shifts, up to 20 hours a week, in a fast-paced restaurant kitchen.",
    achievements: [
      "Maintained high standards of cleanliness and organization",
      "Supported kitchen operations through food prep, dishwashing, and timely restocking",
    ],
    tags: ["Teamwork", "Time Management", "Food Safety"],
  },
  {
    id: "karate-academy",
    role: "Volunteer Assistant Karate Instructor",
    organization: "West Van Karate Academy",
    location: "West Vancouver, BC",
    startDate: "2019",
    endDate: "2022",
    description: "Helped run classes and events at the academy that trained her.",
    achievements: ["Assisted with classes, special events, and programs"],
    tags: ["Mentorship", "Karate", "Community"],
  },
];
