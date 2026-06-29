import { AnimatePresence, motion } from "framer-motion";
import { useGame } from "../../context/GameContext";
import "./octopus.css";

export function OctopusPet() {
  const { orangyPos, facing, speech, showSpeech, clickOrangy } = useGame();

  return (
    <div
      className="octopus-container"
      style={{ transform: `translate(${orangyPos.x}px, ${orangyPos.y}px)` }}
    >
      <AnimatePresence>
        {showSpeech && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.85 }}
            className="octopus-speech"
          >
            {speech}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="octopus-pet"
        style={{ transform: `scaleX(${facing})` }}
        onClick={clickOrangy}
        aria-label="Orangy the octopus guide"
      >
        <div className="octopus-aura" />

        <div className="octopus-sprite">
          <div className="octopus-ear octopus-ear-l" />
          <div className="octopus-ear octopus-ear-r" />

          <div className="octopus-head">
            <div className="octopus-head-top" />
            <div className="octopus-head-front">
              <div className="octopus-eye octopus-eye-l">
                <div className="octopus-eye-shine" />
              </div>
              <div className="octopus-eye octopus-eye-r">
                <div className="octopus-eye-shine" />
              </div>
            </div>
          </div>

          <div className="octopus-tentacles">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} className={`octopus-tentacle octopus-tentacle-${i + 1}`}>
                <span className="tentacle-seg" />
                <span className="tentacle-seg" />
                <span className="tentacle-seg tentacle-tip" />
              </div>
            ))}
          </div>
        </div>
      </button>
    </div>
  );
}
