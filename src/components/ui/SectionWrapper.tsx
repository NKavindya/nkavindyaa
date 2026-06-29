import { motion } from "framer-motion";
import type { ReactNode } from "react";
import type { SectionId } from "../../context/GameContext";
import { TreasureSection } from "../game/TreasureSection";

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  treasureZone?: SectionId;
}

export function SectionWrapper({
  id,
  children,
  className = "",
  title,
  subtitle,
  treasureZone,
}: SectionWrapperProps) {
  return (
    <section id={id} className={`relative scroll-mt-28 px-4 py-20 md:px-8 ${className}`}>
      {treasureZone && <TreasureSection sectionId={treasureZone} />}
      <div className="relative mx-auto max-w-5xl">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            {subtitle && (
              <p className="mb-2 text-sm font-medium uppercase tracking-widest text-dream-500">
                {subtitle}
              </p>
            )}
            {title && (
              <h2
                className="section-title text-3xl md:text-4xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {title}
              </h2>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
