import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";
import profile from "@/assets/profile.jpg";

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 -left-20 w-96 h-96 rounded-full gradient-bg opacity-20 blur-3xl animate-float" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-accent opacity-20 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-4 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-medium tracking-wide mb-6">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            Available for internships & collaborations
          </span>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
            Hi, I'm <span className="gradient-text">Bhargavi Kunduru</span>
          </h1>

          <p className="mt-4 text-lg sm:text-xl font-medium text-muted-foreground">
            AI Product Builder <span className="text-primary">·</span> Software Engineer{" "}
            <span className="text-primary">·</span> AIML Student
          </p>

          <p className="mt-6 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            Building intelligent products with AI and software engineering — turning ideas into
            shipped, real-world experiences.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-bg text-primary-foreground font-semibold shadow-glow hover:scale-[1.03] transition-transform"
            >
              View Projects <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass font-semibold hover:shadow-elegant transition-all"
            >
              <Download className="w-4 h-4" /> Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border font-semibold hover:bg-accent/10 transition-colors"
            >
              <Mail className="w-4 h-4" /> Contact Me
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[
              { v: "10+", l: "Projects" },
              { v: "5+", l: "Certifications" },
              { v: "3rd Yr", l: "B.Tech AIML" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-2xl sm:text-3xl font-display font-bold gradient-text">{s.v}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto"
        >
          <div className="absolute inset-0 gradient-bg blur-3xl opacity-40 rounded-full" />
          <div className="relative glass rounded-3xl p-3 shadow-elegant">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={profile}
                alt="Bhargavi Kunduru — AI Engineer"
                width={768}
                height={768}
                className="w-full max-w-sm aspect-square object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
            <div className="absolute -bottom-4 -right-4 glass rounded-2xl px-4 py-3 shadow-glow">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent animate-glow" />
                <span className="text-xs font-medium">Open to work</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
