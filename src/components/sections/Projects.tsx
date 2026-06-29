import { motion } from "framer-motion";
import { ExternalLink, FileText, Code, Globe } from "lucide-react";
import { projects } from "../../data/portfolio";
import { SectionWrapper } from "../ui/SectionWrapper";

const iconMap = {
  github: Code,
  globe: Globe,
  file: FileText,
};

export function Projects() {
  return (
    <SectionWrapper id="projects" title="Projects" subtitle="Creations" treasureZone="projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className={`glass-panel group overflow-hidden rounded-2xl transition hover:shadow-xl hover:shadow-dream-500/10 ${
              project.featured ? "md:col-span-2" : ""
            }`}
          >
            <div className={`flex flex-col ${project.featured ? "md:flex-row" : ""}`}>
              <div
                className={`relative overflow-hidden ${
                  project.featured ? "md:w-2/5" : "h-44"
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                {project.featured && (
                  <span className="absolute left-3 top-3 rounded-full bg-dream-500 px-3 py-1 text-xs font-medium text-white">
                    Featured · Final Year Project
                  </span>
                )}
              </div>

              <div className={`p-6 ${project.featured ? "md:w-3/5" : ""}`}>
                <p className="mb-1 text-xs font-medium uppercase tracking-wider text-dream-500">
                  {project.subtitle}
                </p>
                <h3
                  className="mb-2 text-xl font-semibold"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {project.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.description}
                </p>

                <div className="mb-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-dream-500/10 px-2.5 py-0.5 text-xs text-dream-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.links.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {project.links.map((link) => {
                    const Icon = iconMap[link.icon];
                    return (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 py-1.5 text-xs font-medium transition hover:bg-dream-500/10"
                      >
                        <Icon size={14} />
                        {link.label}
                        <ExternalLink size={10} className="opacity-50" />
                      </a>
                    );
                  })}
                </div>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
