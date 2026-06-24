import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { awards, certifications, education, profile } from "../../data/portfolio";
import { SectionWrapper } from "../ui/SectionWrapper";

export function About() {
  return (
    <SectionWrapper id="about" title="About Me" subtitle="Chapter One">
      <div className="grid gap-8 lg:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-4 lg:col-span-3"
        >
          {profile.summary.map((para, i) => (
            <p key={i} className="leading-relaxed text-[var(--text-secondary)]">
              {para}
            </p>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-4 lg:col-span-2"
        >
          {awards.map((award) => (
            <div
              key={award.title}
              className="glass-panel flex items-start gap-3 rounded-2xl p-4"
            >
              <Award className="mt-0.5 shrink-0 text-dream-500" size={20} />
              <div>
                <p className="font-medium">{award.title}</p>
                <p className="text-sm text-[var(--text-muted)]">
                  {award.org} · {award.date}
                </p>
              </div>
            </div>
          ))}

          <div className="glass-panel rounded-2xl p-4">
            <div className="mb-3 flex items-center gap-2">
              <GraduationCap className="text-dream-500" size={20} />
              <h3 className="font-medium">Education</h3>
            </div>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.degree}>
                  <p className="text-sm font-medium">{edu.degree}</p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {edu.school} · {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-4">
            <h3 className="mb-3 font-medium">Certifications</h3>
            <ul className="space-y-1.5">
              {certifications.map((cert) => (
                <li key={cert} className="text-sm text-[var(--text-secondary)]">
                  · {cert}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
