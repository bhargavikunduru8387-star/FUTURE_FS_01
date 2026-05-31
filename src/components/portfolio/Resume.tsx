import { motion } from "framer-motion";
import { Download, FileText, GraduationCap, Code2 } from "lucide-react";
import { Section, SectionHeader } from "./Section";

export default function Resume() {
  return (
    <Section id="resume">
      <SectionHeader
        eyebrow="Resume"
        title="Education & credentials"
        description="A quick snapshot — download the full resume for details."
      />

      <div className="grid lg:grid-cols-[1fr_1fr] gap-6 items-start">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 shadow-card relative overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full gradient-bg opacity-20 blur-3xl" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl gradient-bg grid place-items-center shadow-glow">
                <FileText className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl">Bhargavi Kunduru</h3>
                <p className="text-sm text-muted-foreground">Resume · 2025</p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                  <GraduationCap className="w-3.5 h-3.5" /> Education
                </div>
                <p className="font-semibold">B.Tech, Computer Science Engineering (AIML)</p>
                <p className="text-sm text-muted-foreground">3rd Year · Expected 2026</p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                  <Code2 className="w-3.5 h-3.5" /> Core skills
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Python", "Java", "JavaScript", "React", "Tailwind", "MySQL", "MongoDB", "ML", "GenAI"].map((s) => (
                    <span key={s} className="text-xs font-medium px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="/resume.pdf"
                download
                className="w-full inline-flex justify-center items-center gap-2 px-5 py-3 rounded-xl gradient-bg text-primary-foreground font-semibold shadow-glow hover:scale-[1.02] transition-transform"
              >
                <Download className="w-4 h-4" /> Download Resume
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 shadow-card"
        >
          <h3 className="font-display font-bold text-xl mb-4">What I bring</h3>
          <ul className="space-y-3 text-sm">
            {[
              "Strong programming foundation in Python, Java, and JavaScript.",
              "Hands-on with modern web tooling — React, TypeScript, Tailwind.",
              "Practical exposure to ML, generative AI, and agentic AI basics.",
              "Comfortable across the stack — APIs, databases, and front-end.",
              "Product mindset: ship, iterate, measure, repeat.",
            ].map((line) => (
              <li key={line} className="flex gap-3">
                <span className="mt-2 w-1.5 h-1.5 rounded-full gradient-bg shrink-0" />
                <span className="text-muted-foreground">{line}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Section>
  );
}
