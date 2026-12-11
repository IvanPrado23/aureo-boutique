import type { CSSProperties } from "react";
import { PIECE_INFO } from "../data/designer";
import type { Piece } from "../types";

interface BraceletVisualProps {
  pieces: Piece[];
  cord?: string;
  compact?: boolean;
  selected?: string;
  onSelect?: (id: string) => void;
}

export function getPieceGlyph(type: Piece["type"]): string {
  switch (type) {
    case "cross":
    case "silver-cross":
      return "†";
    case "heart":
    case "silver-heart":
      return "♥";
    case "virgin":
    case "silver-virgin":
      return "V";
    case "medal":
    case "silver-medal":
      return "✦";
    default:
      return "";
  }
}

export function BraceletVisual({
  pieces,
  cord = "#181a1b",
  compact = false,
  selected,
  onSelect,
}: BraceletVisualProps) {
  const PieceElement = onSelect ? "button" : "span";

  return (
    <div className={`bracelet-stage ${compact ? "compact" : ""}`}>
      <div className="cord-line" style={{ "--cord": cord } as CSSProperties} />
      <div className="knot left" style={{ background: cord }} />
      <div className="knot right" style={{ background: cord }} />
      <div className="piece-row">
        {pieces.map((p) => {
          const glyph = getPieceGlyph(p.type);
          return (
            <PieceElement
              key={p.id}
              type={onSelect ? "button" : undefined}
              onClick={onSelect ? () => onSelect(p.id) : undefined}
              className={`piece piece-${p.type} ${selected === p.id ? "selected" : ""}`}
              title={PIECE_INFO[p.type].name}
            >
              {glyph && <span>{glyph}</span>}
            </PieceElement>
          );
        })}
      </div>
    </div>
  );
}
