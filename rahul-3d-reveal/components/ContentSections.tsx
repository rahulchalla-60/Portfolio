"use client";

import { motion } from "framer-motion";

const PROJECTS = [
  { name: "Project one", description: "A short, honest description of what it does and why it exists." },
  { name: "Project two", description: "A short, honest description of what it does and why it exists." },
  { name: "Project three", description: "A short, honest description of what it does and why it exists." },
];

const SKILLS = ["TypeScript", "React", "Three.js", "WebGL", "Node.js", "Systems design"];

function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function ContentSections() {
  return (
    <div className="relative bg-void text-paper">
      <section id="projects" className="mx-auto max-w-3xl px-6 py-28">
        <Reveal>
          <h2 className="mb-10 font-mono text-xs uppercase tracking-[0.3em] text-paper/40">
            Projects
          </h2>
        </Reveal>
        <div className="space-y-10">
          {PROJECTS.map((project) => (
            <Reveal key={project.name}>
              <div className="border-b border-paper/10 pb-8">
                <h3 className="text-lg font-medium">{project.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/50">{project.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-3xl px-6 py-20">
        <Reveal>
          <h2 className="mb-10 font-mono text-xs uppercase tracking-[0.3em] text-paper/40">
            Skills
          </h2>
        </Reveal>
        <Reveal>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-paper/15 px-4 py-1.5 text-sm text-paper/70"
              >
                {skill}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="contact" className="mx-auto max-w-3xl px-6 py-28">
        <Reveal>
          <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-paper/40">
            Contact
          </h2>
          <p className="text-sm text-paper/50">
            Reach out at{" "}
            <a href="mailto:hello@example.com" className="text-paper underline underline-offset-4">
              hello@example.com
            </a>
          </p>
        </Reveal>
      </section>
    </div>
  );
}
