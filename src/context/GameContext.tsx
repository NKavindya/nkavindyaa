import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "nk-treasure-data";
const FIVE_MIN_MS = 5 * 60 * 1000;
const WELCOME_MSG = "Welcome to Nipuni's portfolio!";
const PET_W = 72;
const PET_H = 80;

export type SectionId = "skills" | "experience" | "projects";

export interface Treasure {
  id: string;
  sectionId: SectionId;
  xPercent: number;
  yPercent: number;
}

interface TreasureData {
  score: number;
}

interface GameContextValue {
  huntMode: boolean;
  startHunt: () => void;
  stopHunt: () => void;
  score: number;
  treasures: Treasure[];
  sessionCollected: Set<string>;
  treasuresRemaining: number;
  orangyPos: { x: number; y: number };
  facing: 1 | -1;
  speech: string;
  showSpeech: boolean;
  moveOrangy: (dx: number, dy: number) => void;
  setHeldDirection: (dir: "up" | "down" | "left" | "right" | null) => void;
  clickOrangy: () => void;
  greetOrangy: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

function loadData(): TreasureData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as TreasureData & { collected?: string[] };
      return { score: parsed.score ?? 0 };
    }
  } catch {
    /* ignore */
  }
  return { score: 0 };
}

function saveData(data: TreasureData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

const SECTION_PLACEMENTS: Record<SectionId, { xPercent: number; yPercent: number }> = {
  experience: { xPercent: 82, yPercent: 24 },
  skills: { xPercent: 18, yPercent: 26 },
  projects: { xPercent: 50, yPercent: 28 },
};

function generateTreasures(): Treasure[] {
  const sections: SectionId[] = ["experience", "skills", "projects"];
  return sections.map((section) => ({
    id: `${section}-gem`,
    sectionId: section,
    xPercent: SECTION_PLACEMENTS[section].xPercent,
    yPercent: SECTION_PLACEMENTS[section].yPercent,
  }));
}

const ORANGY_CLICK_MSGS = [
  "Hi!",
  "Hiiii!",
  "Ouch!",
  "Hey! That tickles!",
  "Okay okay, I get it!",
  "You're really persistent!",
  "Stop it! If you wanna play, let's go treasure hunting.",
];

const HUNT_STEP = 5;

export function GameProvider({ children }: { children: ReactNode }) {
  const [huntMode, setHuntMode] = useState(false);
  const [score, setScore] = useState(() => loadData().score);
  const [treasures, setTreasures] = useState<Treasure[]>([]);
  const [sessionCollected, setSessionCollected] = useState<Set<string>>(new Set());
  const [orangyPos, setOrangyPos] = useState({ x: 120, y: 200 });
  const [facing, setFacing] = useState<1 | -1>(1);
  const [speech, setSpeech] = useState(WELCOME_MSG);
  const [showSpeech, setShowSpeech] = useState(true);

  const posRef = useRef({ x: 120, y: 200 });
  const velRef = useRef({ x: 1.1, y: 0.8 });
  const speechTimer = useRef<ReturnType<typeof setTimeout>>();
  const lastClickRef = useRef(0);
  const clickStreakRef = useRef(0);
  const huntModeRef = useRef(false);
  const heldDirectionRef = useRef<"up" | "down" | "left" | "right" | null>(null);
  const keysRef = useRef(new Set<string>());

  const showMessage = useCallback((msg: string, duration = 3500) => {
    if (speechTimer.current) clearTimeout(speechTimer.current);
    setSpeech(msg);
    setShowSpeech(true);
    speechTimer.current = setTimeout(() => setShowSpeech(false), duration);
  }, []);

  const persist = useCallback((nextScore: number) => {
    saveData({ score: nextScore });
  }, []);

  const completeHunt = useCallback(() => {
    setHuntMode(false);
    heldDirectionRef.current = null;
    keysRef.current.clear();
    showMessage("Ohh, you collected all the treasure for this time!", 4500);
  }, [showMessage]);

  const checkCollisions = useCallback(
    (x: number, y: number) => {
      const cx = x + PET_W / 2;
      const cy = y + PET_H / 2;
      const toCollect: string[] = [];

      treasures.forEach((t) => {
        if (sessionCollected.has(t.id)) return;
        const el = document.getElementById(`treasure-${t.id}`);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const tx = rect.left + rect.width / 2;
        const ty = rect.top + rect.height / 2;
        if (Math.hypot(cx - tx, cy - ty) < 48) {
          toCollect.push(t.id);
        }
      });

      if (toCollect.length === 0) return;

      setSessionCollected((prev) => {
        const next = new Set(prev);
        let added = 0;
        toCollect.forEach((id) => {
          if (!next.has(id)) {
            next.add(id);
            added += 1;
          }
        });
        if (added === 0) return prev;

        setScore((s) => {
          const newScore = s + added;
          persist(newScore);
          return newScore;
        });

        if (next.size >= treasures.length) {
          setTimeout(() => completeHunt(), 400);
        } else {
          showMessage("Treasure found! +1 ✨", 2200);
        }

        return next;
      });
    },
    [sessionCollected, treasures, persist, showMessage, completeHunt],
  );

  const moveOrangy = useCallback(
    (dx: number, dy: number) => {
      if (!huntModeRef.current) return;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const padTop = 88;
      const padBottom = 16;
      const scrollEdge = 56;

      let { x, y } = posRef.current;

      x = Math.max(8, Math.min(x + dx, w - PET_W - 8));

      if (dx > 0) setFacing(1);
      if (dx < 0) setFacing(-1);

      const nextY = y + dy;

      if (dy < 0 && nextY <= padTop + scrollEdge) {
        window.scrollBy({ top: dy, behavior: "auto" });
      }
      if (dy > 0 && nextY >= h - PET_H - padBottom - scrollEdge) {
        window.scrollBy({ top: dy, behavior: "auto" });
      }

      y = Math.max(padTop, Math.min(nextY, h - PET_H - padBottom));

      posRef.current = { x, y };
      setOrangyPos({ x, y });
      checkCollisions(x, y);
    },
    [checkCollisions],
  );

  const setHeldDirection = useCallback((dir: "up" | "down" | "left" | "right" | null) => {
    heldDirectionRef.current = dir;
  }, []);

  useEffect(() => {
    huntModeRef.current = huntMode;
  }, [huntMode]);

  useEffect(() => {
    showMessage(WELCOME_MSG, 3800);
    return () => {
      if (speechTimer.current) clearTimeout(speechTimer.current);
    };
  }, [showMessage]);

  useEffect(() => {
    if (huntMode) return;

    let raf = 0;
    const tick = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const padTop = 88;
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
      setOrangyPos({ x, y });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [huntMode]);

  useEffect(() => {
    if (!huntMode) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setHuntMode(false);
        return;
      }
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        keysRef.current.add(e.key);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key);
    };

    let raf = 0;
    const tick = () => {
      let dx = 0;
      let dy = 0;

      if (keysRef.current.has("ArrowUp") || heldDirectionRef.current === "up") dy -= HUNT_STEP;
      if (keysRef.current.has("ArrowDown") || heldDirectionRef.current === "down") dy += HUNT_STEP;
      if (keysRef.current.has("ArrowLeft") || heldDirectionRef.current === "left") dx -= HUNT_STEP;
      if (keysRef.current.has("ArrowRight") || heldDirectionRef.current === "right") dx += HUNT_STEP;

      if (dx !== 0 || dy !== 0) moveOrangy(dx, dy);

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      keysRef.current.clear();
      heldDirectionRef.current = null;
    };
  }, [huntMode, moveOrangy]);

  const startHunt = () => {
    const nextTreasures = generateTreasures();
    setTreasures(nextTreasures);
    setSessionCollected(new Set());
    setHuntMode(true);
    showMessage("Treasure hunt! Find gems near Experience, Skills & Projects! 🗺️", 4000);
  };

  const stopHunt = () => {
    setHuntMode(false);
    showMessage("Hunt paused - tap me anytime!", 2500);
  };

  const clickOrangy = () => {
    const now = Date.now();
    if (now - lastClickRef.current > FIVE_MIN_MS) {
      clickStreakRef.current = 0;
    }
    lastClickRef.current = now;

    const idx = Math.min(clickStreakRef.current, ORANGY_CLICK_MSGS.length - 1);
    clickStreakRef.current += 1;
    showMessage(ORANGY_CLICK_MSGS[idx], 2800);
  };

  const greetOrangy = () => {
    showMessage("Hiiiii, how you doing?", 3500);
  };

  const treasuresRemaining = treasures.filter((t) => !sessionCollected.has(t.id)).length;

  return (
    <GameContext.Provider
      value={{
        huntMode,
        startHunt,
        stopHunt,
        score,
        treasures,
        sessionCollected,
        treasuresRemaining,
        orangyPos,
        facing,
        speech,
        showSpeech,
        moveOrangy,
        setHeldDirection,
        clickOrangy,
        greetOrangy,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
}
