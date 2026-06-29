import { useGame, type SectionId } from "../../context/GameContext";
import "../game/treasure.css";

export function TreasureSection({ sectionId }: { sectionId: SectionId }) {
  const { huntMode, treasures, sessionCollected } = useGame();

  if (!huntMode) return null;

  const items = treasures.filter(
    (t) => t.sectionId === sectionId && !sessionCollected.has(t.id),
  );

  if (items.length === 0) return null;

  return (
    <div className="treasure-layer" aria-hidden="true">
      {items.map((t) => (
        <div
          key={t.id}
          id={`treasure-${t.id}`}
          className="treasure-gem"
          style={{ left: `${t.xPercent}%`, top: `${t.yPercent}%` }}
        >
          <span className="treasure-gem-inner">💎</span>
          <span className="treasure-gem-glow" />
        </div>
      ))}
    </div>
  );
}
