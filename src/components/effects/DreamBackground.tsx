import { motion } from "framer-motion";
import { useMemo } from "react";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

export function DreamBackground() {
  const stars = useMemo<Star[]>(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        delay: Math.random() * 4,
        duration: Math.random() * 3 + 2,
      })),
    [],
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="aurora-bg absolute inset-0 opacity-60" />
      <div
        className="absolute inset-0 opacity-30 dark:opacity-50"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 30%, rgba(147,51,234,0.2) 0%, transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(14,165,233,0.15) 0%, transparent 40%),
            radial-gradient(circle at 50% 50%, rgba(236,72,153,0.1) 0%, transparent 50%)
          `,
        }}
      />
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-dream-400 dark:bg-mist-300"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.4, 1] }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}
      <motion.div
        className="absolute -left-32 top-1/4 h-64 w-64 rounded-full bg-dream-400/20 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-32 bottom-1/4 h-72 w-72 rounded-full bg-mist-400/15 blur-3xl"
        animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
