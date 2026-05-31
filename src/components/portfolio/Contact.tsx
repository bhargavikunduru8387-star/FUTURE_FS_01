import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Send, MapPin, Github, Linkedin, Code } from "lucide-react";
import { Section, SectionHeader } from "./Section";

const EMAIL = "bhargavi.kunduru@example.com";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "");
    const email = String(fd.get("email") ?? "");
    const message = String(fd.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Bhargavi,\n\n${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setSent(true);
      setLoading(false);
    }, 400);
  };

  return (
    <Section id="contact">
      <SectionHeader
        eyebrow="Contact"
        title="Let's build something together"
        description="Have an idea, role, or collaboration in mind? Drop a message — I usually reply within a day."
      />

      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 shadow-card space-y-5"
        >
          <div>
            <h3 className="font-display font-bold text-xl mb-2">Reach out</h3>
            <p className="text-sm text-muted-foreground">
              Prefer email? You can also DM me on any of these.
            </p>
          </div>

          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl glass grid place-items-center">
                <Mail className="w-4 h-4 text-primary" />
              </span>
              <a href={`mailto:${EMAIL}`} className="hover:text-primary transition-colors">{EMAIL}</a>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl glass grid place-items-center">
                <MapPin className="w-4 h-4 text-primary" />
              </span>
              <span className="text-muted-foreground">India · Open to remote</span>
            </li>
          </ul>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Socials</p>
            <div className="flex gap-2">
              {[
                { href: "https://github.com/", icon: Github, label: "GitHub" },
                { href: "https://linkedin.com/", icon: Linkedin, label: "LinkedIn" },
                { href: "https://leetcode.com/", icon: Code, label: "LeetCode" },
                { href: `mailto:${EMAIL}`, icon: Mail, label: "Email" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-11 h-11 rounded-xl glass grid place-items-center hover:shadow-glow hover:-translate-y-0.5 transition-all"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 shadow-card space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Name</span>
              <input
                name="name"
                required
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl bg-input/40 border border-border focus:outline-none focus:ring-2 focus:ring-ring transition-all"
              />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Email</span>
              <input
                name="email"
                type="email"
                required
                placeholder="you@email.com"
                className="w-full px-4 py-3 rounded-xl bg-input/40 border border-border focus:outline-none focus:ring-2 focus:ring-ring transition-all"
              />
            </label>
          </div>
          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Message</span>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Tell me a bit about what you're building..."
              className="w-full px-4 py-3 rounded-xl bg-input/40 border border-border focus:outline-none focus:ring-2 focus:ring-ring transition-all resize-none"
            />
          </label>
          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex justify-center items-center gap-2 px-6 py-3 rounded-xl gradient-bg text-primary-foreground font-semibold shadow-glow hover:scale-[1.01] transition-transform disabled:opacity-60"
          >
            <Send className="w-4 h-4" />
            {loading ? "Opening mail…" : sent ? "Sent! Thank you." : "Send Message"}
          </button>
          <p className="text-xs text-muted-foreground text-center">
            Submitting opens your email app. EmailJS can be wired in with an API key for direct sending.
          </p>
        </motion.form>
      </div>
    </Section>
  );
}
