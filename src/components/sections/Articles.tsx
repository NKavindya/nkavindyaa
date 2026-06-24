import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { articles } from "../../data/portfolio";
import { SectionWrapper } from "../ui/SectionWrapper";

export function Articles() {
  return (
    <SectionWrapper id="articles" title="Articles & Blogs" subtitle="Stories">
      <div className="grid gap-5 md:grid-cols-2">
        {articles.map((article, i) => (
          <motion.a
            key={article.title}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel group flex overflow-hidden rounded-2xl transition hover:shadow-lg hover:shadow-dream-500/10"
          >
            <div className="h-auto w-28 shrink-0 overflow-hidden sm:w-36">
              <img
                src={article.image}
                alt={article.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="mb-1 text-sm font-semibold leading-snug group-hover:text-dream-500">
                  {article.title}
                </h3>
                <p className="line-clamp-2 text-xs text-[var(--text-muted)]">
                  {article.description}
                </p>
              </div>
              <ArrowUpRight
                size={16}
                className="mt-2 self-end text-dream-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </div>
          </motion.a>
        ))}
      </div>
    </SectionWrapper>
  );
}
