import type { ExperienceEntry } from "@/types";

export const experience: ExperienceEntry[] = [
  {
    id: "hollyburn",
    role: "Youth Leader",
    organization: "Hollyburn Country Club",
    location: "West Vancouver, BC",
    startDate: "Feb 2024",
    endDate: "Current",
    description: "Supervises groups of children under 12 during high-volume club hours, balancing safety, engagement, and professionalism in real time.",
    achievements: [
      "Maintains a safe, engaging environment for children under 12 across daily shifts",
      "Communicates directly with parents to build trust and ensure consistent, high-quality care",
      "Balances multiple responsibilities under pressure while upholding safety and organizational standards",
    ],
    tags: ["Childcare", "Communication", "Leadership"],
  },
  {
    id: "ancora",
    role: "Dishwasher & Food Prep",
    organization: "Ancora Ambleside",
    location: "West Vancouver, BC",
    startDate: "Sep 2022",
    endDate: "Aug 2023",
    description: "Worked up to 20 hours a week across 8-hour shifts in a high-volume restaurant kitchen, keeping pace with constant ticket flow.",
    achievements: [
      "Upheld strict cleanliness and food-safety standards under fast-paced kitchen conditions",
      "Supported full kitchen operations, including food prep, dishwashing, and real-time restocking, to keep service running without delay",
    ],
    tags: ["Teamwork", "Time Management", "Food Safety"],
  },
  {
    // Added 2026-08-12 from Emily's own account -- her actual job title here
    // wasn't specified, "Restaurant Staff" is a generic placeholder, not a
    // confirmed title. Replace once she gives the real one.
    id: "joeys-shipyards",
    role: "Restaurant Staff",
    organization: "Joey's Shipyards",
    location: "[ PLACEHOLDER: confirm location ]",
    startDate: "Aug 2022",
    endDate: "Aug 2022",
    description: "Her first paid job, a few weeks at 13 years old before Ancora Ambleside offered her a role closer to home.",
    achievements: [
      "Worked a seven-day stretch across two scheduled weeks, all in 8-hour shifts, without missing a shift",
    ],
    tags: ["First Job", "Endurance"],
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
