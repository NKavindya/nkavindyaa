import { motion } from "framer-motion";
import { skills } from "../../data/portfolio";
import { SectionWrapper } from "../ui/SectionWrapper";

const categoryLabels: Record<string, string> = {
  core: "Core Stack",
  architecture: "Architecture",
  security: "Security",
  realtime: "Real-time",
  integration: "Integration",
  ai: "AI & LLM",
  mobile: "Mobile",
  languages: "Languages",
  devops: "DevOps",
  process: "Process",
};

export function Skills() {
  const grouped = skills.reduce<Record<string, typeof skills>>((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <SectionWrapper id="skills" title="Skills" subtitle="Power-ups" treasureZone="skills">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(grouped).map(([category, items], ci) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: ci * 0.05 }}
            className="glass-panel rounded-2xl p-5"
          >
            <h3
              className="mb-4 text-sm font-semibold uppercase tracking-wider text-dream-500"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {categoryLabels[category] ?? category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {items.map((skill, si) => (
                <motion.span
                  key={skill.name}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: ci * 0.05 + si * 0.03 }}
                  whileHover={{ scale: 1.08, y: -2 }}
                  className="cursor-default rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium transition hover:border-dream-400/50 hover:shadow-md hover:shadow-dream-500/10"
                >
                  {skill.name}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
