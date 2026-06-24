import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { galleryImages } from "../../data/portfolio";
import { SectionWrapper } from "../ui/SectionWrapper";

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [walkPosition, setWalkPosition] = useState(0);

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const navigate = useCallback(
    (dir: -1 | 1) => {
      if (selectedIndex === null) return;
      const next = (selectedIndex + dir + galleryImages.length) % galleryImages.length;
      setSelectedIndex(next);
    },
    [selectedIndex],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") navigate(-1);
      if (e.key === "ArrowRight") navigate(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex, navigate]);

  return (
    <SectionWrapper id="gallery" title="Gallery" subtitle="A Museum of Moments">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mx-auto mb-8 max-w-xl text-center text-sm text-[var(--text-muted)]"
      >
        Step into my gallery - photography captured for fun. Click any
        frame to view up close, like standing before a painting.
      </motion.p>

      <div className="gallery-wall relative overflow-hidden rounded-3xl border border-[var(--border)] shadow-2xl">
        <div className="gallery-floor pointer-events-none absolute inset-x-0 bottom-0 h-20" />

        <div className="overflow-x-auto px-4 pb-8 pt-10">
          <motion.div
            className="flex gap-6 px-4"
            drag="x"
            dragConstraints={{ left: -((galleryImages.length * 220) - 600), right: 0 }}
            style={{ x: walkPosition }}
            onDragEnd={(_, info) => setWalkPosition((p) => p + info.offset.x)}
          >
            {galleryImages.map((img, i) => (
              <motion.button
                key={img}
                type="button"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 8) * 0.05 }}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => openLightbox(i)}
                className="frame-glow group relative shrink-0 cursor-pointer border-none bg-transparent p-0 outline-none"
              >
                <div className="gallery-frame rounded-sm p-2 shadow-xl">
                  <div className="gallery-frame-inner rounded-sm p-1">
                    <div className="relative h-44 w-36 overflow-hidden sm:h-52 sm:w-44">
                      <img
                        src={`/images/${img}`}
                        alt=""
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>

        <p className="gallery-hint pb-4 text-center text-xs">
          ← Drag to walk through the gallery →
        </p>
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-h-[90vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="gallery-frame rounded-sm p-3 shadow-2xl">
                <div className="gallery-frame-inner rounded-sm p-2">
                  <img
                    src={`/images/${galleryImages[selectedIndex]}`}
                    alt=""
                    className="max-h-[75vh] max-w-full object-contain"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                className="absolute -right-3 -top-3 rounded-full bg-white/10 p-2 text-white backdrop-blur transition hover:bg-white/20"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              <button
                type="button"
                onClick={() => navigate(-1)}
                className="absolute left-0 top-1/2 -translate-x-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white backdrop-blur transition hover:bg-white/20 sm:-translate-x-12"
                aria-label="Previous"
              >
                <ChevronLeft size={24} />
              </button>

              <button
                type="button"
                onClick={() => navigate(1)}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-10 rounded-full bg-white/10 p-2 text-white backdrop-blur transition hover:bg-white/20 sm:translate-x-12"
                aria-label="Next"
              >
                <ChevronRight size={24} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
