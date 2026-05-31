import { motion } from "framer-motion";
import { GraduationCap, Lightbulb, Rocket, Heart } from "lucide-react";
import { Section, SectionHeader } from "./Section";

const highlights = [
  { icon: GraduationCap, title: "B.Tech CSE — AIML", desc: "3rd-year student specializing in Artificial Intelligence & Machine Learning." },
  { icon: Lightbulb, title: "Problem Solver", desc: "Love breaking down complex problems into elegant, scalable solutions." },
  { icon: Rocket, title: "Product Builder", desc: "Ship end-to-end experiences from idea to deployment." },
  { icon: Heart, title: "Always Learning", desc: "Exploring generative AI, agentic systems, and modern web stacks." },
];

export default function About() {
  return (
    <Section id="about">
      <SectionHeader
        eyebrow="About Me"
        title="Engineering ideas into intelligent products"
        description="I blend software engineering with applied AI to build things people actually use."
      />

      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-8 shadow-card sticky top-28"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl gradient-bg grid place-items-center shadow-glow">
              <span className="font-display font-bold text-xl text-primary-foreground">BK</span>
            </div>
            <div>
              <h3 className="font-display font-bold text-xl">Bhargavi Kunduru</h3>
              <p className="text-sm text-muted-foreground">AIML Engineer in the making</p>
            </div>
          </div>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between"><span className="text-muted-foreground">Location</span><span className="font-medium">India</span></li>
            <li className="flex justify-between"><span className="text-muted-foreground">Degree</span><span className="font-medium">B.Tech CSE (AIML)</span></li>
            <li className="flex justify-between"><span className="text-muted-foreground">Year</span><span className="font-medium">3rd Year</span></li>
            <li className="flex justify-between"><span className="text-muted-foreground">Focus</span><span className="font-medium">AI · Web · Products</span></li>
            <li className="flex justify-between"><span className="text-muted-foreground">Languages</span><span className="font-medium">English, Telugu, Hindi</span></li>
          </ul>
          <a
            href="#contact"
            className="mt-6 w-full inline-flex justify-center items-center px-5 py-3 rounded-xl gradient-bg text-primary-foreground font-semibold shadow-glow hover:scale-[1.02] transition-transform"
          >
            Hire Me
          </a>
        </motion.div>

        <div className="space-y-5">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-base sm:text-lg leading-relaxed text-muted-foreground"
          >
            I'm a third-year B.Tech student in Computer Science Engineering with a specialization
            in Artificial Intelligence and Machine Learning. I'm passionate about software
            development, AI, problem-solving, and building impactful products that bridge
            engineering and real human value.
          </motion.p>

          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-2xl p-5 hover:shadow-glow hover:-translate-y-1 transition-all"
              >
                <div className="w-10 h-10 rounded-xl gradient-bg grid place-items-center mb-3 shadow-glow">
                  <h.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <h4 className="font-display font-semibold mb-1">{h.title}</h4>
                <p className="text-sm text-muted-foreground">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
