import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "project-1",
    title: "Awesome Project",
    period: { start: "2023" },
    link: "https://example.com",
    skills: ["React", "Next.js"],
    description: "A dummy project description.",
    image: { src: "https://placehold.co/1200x800/png", alt: "Dummy Project" }
  }
]
