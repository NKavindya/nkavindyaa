import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { useGame } from "../../context/GameContext";
import { profile } from "../../data/portfolio";

export function Hero() {
  const { greetOrangy, startHunt, huntMode } = useGame();

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center px-4 pt-24 text-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative mb-8"
      >
        <motion.div
          className="absolute -inset-4 rounded-full bg-dream-400/30 blur-2xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <img
          src={profile.avatar}
          alt={profile.name}
          className="relative h-32 w-32 rounded-full border-4 border-dream-400/50 object-cover shadow-2xl md:h-40 md:w-40"
        />
        <motion.div
          className="absolute -right-2 -top-2"
          animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Sparkles className="text-dream-400" size={28} />
        </motion.div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-dream-500"
      >
        Software Engineer
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="section-title mb-4 text-4xl md:text-6xl lg:text-7xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        <span className="text-gradient">{profile.name}</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mx-auto mb-4 max-w-2xl text-lg text-[var(--text-secondary)] md:text-xl"
      >
        {profile.title}
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mb-6 text-sm text-[var(--text-muted)]"
      >
        {profile.location}
        {" · "}
        <button
          type="button"
          onClick={greetOrangy}
          className="orangy-hi-link"
        >
          Say hi to Orangy the octopus!
        </button>
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mb-4 flex flex-wrap justify-center gap-3"
      >
        <a
          href="#skills"
          className="rounded-2xl bg-dream-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-dream-500/30 transition hover:bg-dream-700 hover:shadow-dream-500/50"
        >
          See Skills
        </a>
        <a
          href="#experience"
          className="glass-panel rounded-2xl px-6 py-3 text-sm font-medium transition hover:bg-dream-500/10"
        >
          See Experience
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85 }}
      >
        <button
          type="button"
          onClick={startHunt}
          className="treasure-hunt-link"
          disabled={huntMode}
        >
          {huntMode ? "Treasure hunt in progress…" : "Go treasure hunting with Orangy"}
        </button>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.2, y: { duration: 2, repeat: Infinity } }}
        className="absolute bottom-10 text-[var(--text-muted)]"
        aria-label="Scroll down"
      >
        <ArrowDown size={24} />
      </motion.a>
    </section>
  );
}
