import { motion } from "framer-motion";
import { Award, Trophy, BookOpen, Zap } from "lucide-react";
import { Section, SectionHeader } from "./Section";

const items = [
  { icon: Trophy, type: "Hackathon", title: "AI for Good Hackathon — Finalist", date: "2025", desc: "Built an accessibility-focused AI assistant within 24 hours and placed in the top finalists." },
  { icon: Award, type: "Certification", title: "Generative AI with Large Language Models", date: "2024", desc: "DeepLearning.AI · Hands-on training in transformer architectures and fine-tuning." },
  { icon: BookOpen, type: "Workshop", title: "Agentic AI Bootcamp", date: "2024", desc: "Explored autonomous agents, tool-use, and orchestration with modern LLM frameworks." },
  { icon: Zap, type: "Achievement", title: "Top Performer — DSA Sprint", date: "2024", desc: "Solved 200+ data structure & algorithm problems across LeetCode and HackerRank." },
  { icon: Award, type: "Certification", title: "Machine Learning Specialization", date: "2023", desc: "Coursera · Andrew Ng's foundational ML curriculum with applied projects." },
];

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeader
        eyebrow="Journey"
        title="Experience & achievements"
        description="Hackathons, certifications, workshops, and milestones along the way."
      />

      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />

        <ul className="space-y-8">
          {items.map((it, i) => (
            <motion.li
              key={it.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`relative sm:grid sm:grid-cols-2 sm:gap-8 ${i % 2 === 0 ? "" : "sm:[&>*:first-child]:col-start-2"}`}
            >
              <div className={`pl-12 sm:pl-0 ${i % 2 === 0 ? "sm:pr-8 sm:text-right" : "sm:pl-8"}`}>
                <div className={`glass rounded-2xl p-5 hover:shadow-glow transition-all inline-block text-left`}>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                    <span>{it.type}</span>
                    <span className="text-muted-foreground">· {it.date}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg mb-1">{it.title}</h3>
                  <p className="text-sm text-muted-foreground">{it.desc}</p>
                </div>
              </div>
              <span className="absolute left-4 sm:left-1/2 top-5 sm:-translate-x-1/2 -translate-x-1/2 w-8 h-8 rounded-full gradient-bg grid place-items-center shadow-glow ring-4 ring-background">
                <it.icon className="w-4 h-4 text-primary-foreground" />
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
