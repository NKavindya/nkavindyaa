import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import "./octopus.css";

const WELCOME_MSG = "Welcome to Nipuni's wonderworld!";
const CLICK_MESSAGES = [
  "Hi! I'm Orangy — your guide!",
  "Did you see Nipuni's skills?",
  "Did you check her experience?",
  "Ohhh did you see the gallery?",
  "Explore the projects — they're awesome!",
];

const PET_W = 72;
const PET_H = 80;
const SPEED = 1.1;

export function OctopusPet() {
  const [pos, setPos] = useState({ x: 120, y: 200 });
  const [facing, setFacing] = useState<1 | -1>(1);
  const [speech, setSpeech] = useState(WELCOME_MSG);
  const [showSpeech, setShowSpeech] = useState(true);
  const posRef = useRef({ x: 120, y: 200 });
  const velRef = useRef({ x: SPEED, y: SPEED * 0.75 });
  const speechTimer = useRef<ReturnType<typeof setTimeout>>();

  const showMessage = useCallback((msg: string, duration = 3500) => {
    if (speechTimer.current) clearTimeout(speechTimer.current);
    setSpeech(msg);
    setShowSpeech(true);
    speechTimer.current = setTimeout(() => setShowSpeech(false), duration);
  }, []);

  useEffect(() => {
    showMessage(WELCOME_MSG, 3800);
    return () => {
      if (speechTimer.current) clearTimeout(speechTimer.current);
    };
  }, [showMessage]);

  useEffect(() => {
    let raf = 0;

    const tick = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const padTop = 72;
      const padBottom = 16;

      let { x, y } = posRef.current;
      let { x: vx, y: vy } = velRef.current;

      x += vx;
      y += vy;

      if (x <= 8) {
        x = 8;
        vx = Math.abs(vx);
        setFacing(1);
      } else if (x >= w - PET_W - 8) {
        x = w - PET_W - 8;
        vx = -Math.abs(vx);
        setFacing(-1);
      }

      if (y <= padTop) {
        y = padTop;
        vy = Math.abs(vy);
      } else if (y >= h - PET_H - padBottom) {
        y = h - PET_H - padBottom;
        vy = -Math.abs(vy);
      }

      posRef.current = { x, y };
      velRef.current = { x: vx, y: vy };
      setPos({ x, y });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleClick = () => {
    const msg = CLICK_MESSAGES[Math.floor(Math.random() * CLICK_MESSAGES.length)];
    showMessage(msg, 3200);
  };

  return (
    <div
      className="octopus-container"
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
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
        onClick={handleClick}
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
