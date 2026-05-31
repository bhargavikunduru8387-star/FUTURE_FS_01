import { motion } from "framer-motion";
import { Code2, Globe, Database, Wrench, Brain } from "lucide-react";
import { Section, SectionHeader } from "./Section";

const groups = [
  { icon: Code2, title: "Programming", skills: [{ n: "Java", v: 85 }, { n: "Python", v: 90 }, { n: "JavaScript", v: 80 }] },
  { icon: Globe, title: "Web Development", skills: [{ n: "React", v: 85 }, { n: "HTML", v: 95 }, { n: "CSS", v: 90 }, { n: "Tailwind CSS", v: 88 }] },
  { icon: Database, title: "Databases", skills: [{ n: "MySQL", v: 80 }, { n: "MongoDB", v: 75 }] },
  { icon: Wrench, title: "Tools", skills: [{ n: "Git", v: 88 }, { n: "GitHub", v: 90 }, { n: "VS Code", v: 95 }] },
  { icon: Brain, title: "AI / ML", skills: [{ n: "Machine Learning", v: 82 }, { n: "Generative AI", v: 80 }, { n: "Agentic AI Basics", v: 70 }] },
];

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeader
        eyebrow="Toolbox"
        title="Skills & technologies"
        description="A growing toolkit across software, web, data, and AI."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className="glass rounded-3xl p-6 hover:shadow-glow transition-all group"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl gradient-bg grid place-items-center shadow-glow group-hover:scale-110 transition-transform">
                <g.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg">{g.title}</h3>
            </div>
            <ul className="space-y-3">
              {g.skills.map((s) => (
                <li key={s.n}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium">{s.n}</span>
                    <span className="text-muted-foreground">{s.v}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.v}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full gradient-bg rounded-full"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
