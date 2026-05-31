import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { Section, SectionHeader } from "./Section";
import resumeImg from "@/assets/project-resume.jpg";
import interviewImg from "@/assets/project-interview.jpg";
import studentImg from "@/assets/project-student.jpg";
import portfolioImg from "@/assets/project-portfolio.jpg";

const projects = [
  {
    title: "AI Resume Analyzer",
    desc: "An AI-powered tool that parses resumes and gives instant feedback on skills, ATS-readiness, and role fit.",
    tech: ["Python", "NLP", "Streamlit", "Generative AI"],
    img: resumeImg,
    github: "https://github.com/",
    demo: "#",
  },
  {
    title: "Smart Interview Prep Assistant",
    desc: "Conversational assistant that simulates interviews, evaluates answers, and recommends learning paths.",
    tech: ["React", "LLM APIs", "Node.js", "Tailwind"],
    img: interviewImg,
    github: "https://github.com/",
    demo: "#",
  },
  {
    title: "Student Management System",
    desc: "Full-stack web app for managing students, courses, attendance, and grades with role-based access.",
    tech: ["Java", "MySQL", "Spring", "React"],
    img: studentImg,
    github: "https://github.com/",
    demo: "#",
  },
  {
    title: "Personal Portfolio Website",
    desc: "This very portfolio — built with React, TypeScript, Tailwind, and Framer Motion. Glassmorphic and responsive.",
    tech: ["React", "TypeScript", "Tailwind", "Framer Motion"],
    img: portfolioImg,
    github: "https://github.com/",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="Work"
        title="Featured projects"
        description="A selection of products and experiments I've built recently."
      />

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="group glass rounded-3xl overflow-hidden hover:shadow-elegant hover:-translate-y-1 transition-all"
          >
            <div className="relative aspect-video overflow-hidden">
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            </div>
            <div className="p-6">
              <h3 className="font-display font-bold text-xl mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs font-medium px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-accent/10 transition-colors"
                >
                  <Github className="w-4 h-4" /> Code
                </a>
                <a
                  href={p.demo}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg gradient-bg text-primary-foreground text-sm font-semibold shadow-glow hover:scale-105 transition-transform"
                >
                  <ExternalLink className="w-4 h-4" /> Live Demo
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
