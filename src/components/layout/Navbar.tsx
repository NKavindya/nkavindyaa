import { motion } from "framer-motion";
import { useState } from "react";
import { useGame } from "../../context/GameContext";
import { navItems } from "../../data/portfolio";
import { useScrollSpy } from "../../hooks/useScrollSpy";

function TreasureScoreTooltip() {
  const { score, huntMode, treasuresRemaining } = useGame();

  const tooltipText = huntMode
    ? `${treasuresRemaining} of 3 treasures left this hunt · ${score} collected in total`
    : score === 0
      ? "Start a treasure hunt with Orangy to collect gems!"
      : `${score} treasure${score === 1 ? "" : "s"} collected across all hunts`;

  return (
    <div className="treasure-score-wrap">
      <div className="treasure-score-badge" tabIndex={0}>
        💎 {score}
      </div>
      <div className="treasure-score-tooltip" role="tooltip">
        {tooltipText}
      </div>
    </div>
  );
}

export function Navbar() {
  const { score, huntMode } = useGame();
  const active = useScrollSpy(navItems.map((n) => n.id));
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="glass-panel fixed left-1/2 top-4 z-50 flex w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 items-center gap-3 rounded-2xl px-4 py-2.5 shadow-lg md:px-6"
      >
        <a
          href="#home"
          className="shrink-0 text-lg font-semibold text-gradient"
          style={{ fontFamily: "var(--font-display)" }}
        >
          NK ✦
        </a>

        <div className="hidden min-w-0 flex-1 items-center justify-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rounded-xl px-3 py-1.5 text-sm transition-all ${
                active === item.id
                  ? "bg-dream-500/20 font-medium text-dream-300"
                  : "text-[var(--text-secondary)] hover:bg-dream-500/10"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          {(score > 0 || huntMode) && <TreasureScoreTooltip />}
          <button
            type="button"
            className="flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-xl border border-[var(--border)] md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block h-0.5 w-4 bg-current transition ${menuOpen ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-4 bg-current transition ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-4 bg-current transition ${menuOpen ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </button>
        </div>
      </motion.nav>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel fixed left-4 right-4 top-20 z-50 rounded-2xl p-4 shadow-xl md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm ${
                  active === item.id
                    ? "bg-dream-500/20 font-medium"
                    : "hover:bg-dream-500/10"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </>
  );
}
