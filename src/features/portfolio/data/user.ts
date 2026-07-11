import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Rahul",
  lastName: "Challa",
  displayName: "Rahul",
  username: "rahulchalla-60",
  gender: "male",
  pronouns: "he/him",
  bio: "Creating with code. Small details matter.",
  flipSentences: [
    "Creating with code.",
    "Software Engineer",
    "Open source contributor",
    "Tech enthusiast.",
  ],
  address: "Hyderabad, India",
  phoneNumberB64: "", 
  emailB64: "",
  website: "",
  jobTitle: "Software Engineer",
  jobs: [
    {
      title: "Software Engineer",
      company: "Achala Health Services",
      website: "https://example.com",
      experienceId: "achala",
    },
    {
      title: "Freelancer",
      company: "Self-Employed",
      website: "https://example.com",
      experienceId: "freelance",
    },
  ],
  about: `I’m Rahul — a Software Engineer with experience in building polished web applications.
  
Passionate about exploring new technologies and turning ideas into reality through thoughtfully crafted projects.`,
  avatar: "/profile.jpg",
  avatarVariants: {
    lightOff: "/profile.jpg",
    lightOn: "/profile.jpg",
    darkOff: "/profile.jpg",
    darkOn: "/profile.jpg",
  },
  ogImage: "https://placehold.co/1200x630/png",
  namePronunciationUrl: "",
  timeZone: "Asia/Kolkata",
  keywords: [
    "rahul",
    "rahul challa",
    "portfolio",
    "developer",
  ],
  dateCreated: "2026-07-05",
}
