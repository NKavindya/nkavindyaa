import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { experience } from "../../data/portfolio";
import { SectionWrapper } from "../ui/SectionWrapper";

export function Experience() {
  return (
    <SectionWrapper id="experience" title="Experience" subtitle="The Journey" treasureZone="experience">
      <div className="relative space-y-0">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-dream-400 via-mist-400 to-transparent md:left-1/2 md:block md:-translate-x-px" />

        {experience.map((job, i) => (
          <motion.div
            key={`${job.company}-${job.role}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.1 }}
            className={`relative mb-8 flex flex-col md:mb-12 ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            <div className="hidden w-1/2 md:block" />
            <div
              className={`w-full md:w-1/2 ${
                i % 2 === 0 ? "md:pl-10" : "md:pr-10"
              }`}
            >
              <div className="glass-panel group rounded-2xl p-6 transition hover:shadow-lg hover:shadow-dream-500/10">
                <div className="absolute -left-[9px] top-8 hidden h-4 w-4 rounded-full border-2 border-dream-400 bg-[var(--bg-primary)] md:left-1/2 md:block md:-translate-x-1/2" />

                <div className="mb-3 flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-dream-500/15">
                    <Briefcase className="text-dream-500" size={18} />
                  </div>
                  <div>
                    <h3 className="font-semibold">{job.role}</h3>
                    <p className="text-sm text-dream-500">{job.company}</p>
                  </div>
                </div>

                <div className="mb-4 flex flex-wrap gap-3 text-xs text-[var(--text-muted)]">
                  <span>{job.period}</span>
                  <span className="flex items-center gap-1">
                    <MapPin size={12} /> {job.location}
                  </span>
                </div>

                <ul className="space-y-2">
                  {job.highlights.map((h) => (
                    <li
                      key={h.slice(0, 40)}
                      className="text-sm leading-relaxed text-[var(--text-secondary)] before:mr-2 before:text-dream-400 before:content-['✦']"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
