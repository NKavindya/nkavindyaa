import { motion } from "framer-motion";
import { Code, Link, Mail, BookOpen } from "lucide-react";
import { profile } from "../../data/portfolio";
import { SectionWrapper } from "../ui/SectionWrapper";

const socials = [
  { icon: Mail, label: "Email", href: `mailto:${profile.email}` },
  { icon: Link, label: "LinkedIn", href: profile.linkedin },
  { icon: Code, label: "GitHub", href: profile.github },
  { icon: BookOpen, label: "Medium", href: profile.medium },
];

export function Contact() {
  return (
    <SectionWrapper id="contact" title="Let's Connect" subtitle="Final Portal">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-panel mx-auto max-w-2xl rounded-3xl p-8 text-center"
      >
        <p className="mb-6 text-[var(--text-secondary)]">
          Ready to build something wonderful together? Reach out through any of
          these portals.
        </p>

        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {socials.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target={s.label === "Email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.05 }}
              className="flex flex-col items-center gap-2 rounded-2xl border border-[var(--border)] p-4 transition hover:border-dream-400/50 hover:bg-dream-500/5 hover:shadow-lg hover:shadow-dream-500/10"
            >
              <s.icon className="text-dream-500" size={22} />
              <span className="text-xs font-medium">{s.label}</span>
            </motion.a>
          ))}
        </div>

        <a
          href={`mailto:${profile.email}`}
          className="inline-block rounded-2xl bg-dream-600 px-8 py-3 text-sm font-medium text-white shadow-lg shadow-dream-500/30 transition hover:bg-dream-700"
        >
          Send a Message
        </a>
      </motion.div>
    </SectionWrapper>
  );
}
