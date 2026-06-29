import { useGame } from "../../context/GameContext";
import "./hunt-controls.css";

type Direction = "up" | "down" | "left" | "right";

export function HuntControls() {
  const { huntMode, stopHunt, setHeldDirection } = useGame();

  const holdDir = (dir: Direction) => setHeldDirection(dir);
  const releaseDir = () => setHeldDirection(null);

  if (!huntMode) return null;

  return (
    <div className="hunt-controls">
      <button type="button" className="hunt-exit" onClick={stopHunt} aria-label="Exit hunt">
        ✕ Exit hunt
      </button>

      <div className="hunt-dpad">
        <button
          type="button"
          className="hunt-btn hunt-btn-up"
          onPointerDown={() => holdDir("up")}
          onPointerUp={releaseDir}
          onPointerLeave={releaseDir}
          onPointerCancel={releaseDir}
          aria-label="Move up"
        >
          ↑
        </button>
        <button
          type="button"
          className="hunt-btn hunt-btn-left"
          onPointerDown={() => holdDir("left")}
          onPointerUp={releaseDir}
          onPointerLeave={releaseDir}
          onPointerCancel={releaseDir}
          aria-label="Move left"
        >
          ←
        </button>
        <button
          type="button"
          className="hunt-btn hunt-btn-right"
          onPointerDown={() => holdDir("right")}
          onPointerUp={releaseDir}
          onPointerLeave={releaseDir}
          onPointerCancel={releaseDir}
          aria-label="Move right"
        >
          →
        </button>
        <button
          type="button"
          className="hunt-btn hunt-btn-down"
          onPointerDown={() => holdDir("down")}
          onPointerUp={releaseDir}
          onPointerLeave={releaseDir}
          onPointerCancel={releaseDir}
          aria-label="Move down"
        >
          ↓
        </button>
      </div>

      <p className="hunt-hint">Hold arrows to move · page scrolls with you</p>
    </div>
  );
}
