import { BriefcaseBusinessIcon, CodeXmlIcon } from "lucide-react"
import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "acme",
    companyName: "Acme Corp",
    companyLogo: "https://placehold.co/400x400/png",
    companyWebsite: "https://example.com",
    location: "Remote",
    locationType: "Remote",
    positions: [
      {
        id: "1",
        title: "Senior Developer",
        employmentPeriod: { start: "01.2023" },
        employmentType: "Full-time",
        icon: <CodeXmlIcon />,
        description: "- Developed modern web applications.",
        skills: ["React", "TypeScript"],
        isExpanded: true,
      }
    ],
    isCurrentEmployer: true,
  }
]
