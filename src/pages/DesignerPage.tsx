import { useEffect, useMemo, useState } from "react";
import { BraceletVisual, getPieceGlyph } from "../components/BraceletVisual";
import { GoldCertificateBanner } from "../components/GoldCertificateBanner";
import { Icon } from "../components/Icon";
import {
  BASE_DESIGNS,
  CENTER_CHARM_TYPES,
  CORD_COLORS,
  GOLD_TO_SILVER_MAP,
  PIECE_INFO,
  PIECE_LIBRARY,
  PIECE_ORDER,
  SILVER_TO_GOLD_MAP,
  STARTER_PIECES,
  WRIST_SIZES,
  detectDesignMetal,
  getDesignMetalLabel,
} from "../data/designer";
import type { CordColor, CustomBraceletOrderData, Piece, PieceType, SizeGuideTab } from "../types";
import { STORAGE_KEYS } from "../utils/storage";
import { buildCustomBraceletMessage, buildWhatsAppUrl } from "../utils/whatsapp";

interface DesignerPageProps {
  initial?: number;
  notify: (message: string) => void;
  openSizeGuide: (tab: SizeGuideTab) => void;
  onAddCustomToOrder: (design: CustomBraceletOrderData) => void;
}

function createId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `piece-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function DesignerPage({
  initial,
  notify,
  openSizeGuide,
  onAddCustomToOrder,
}: DesignerPageProps) {
  const [pieces, setPieces] = useState<Piece[]>(STARTER_PIECES);
  const [cord, setCord] = useState<CordColor>(CORD_COLORS[0]);
  const [wristSize, setWristSize] = useState<string>(WRIST_SIZES[0]);
  const [selected, setSelected] = useState<string>();
  const [category, setCategory] = useState<string>("Oro 18K");
  const [history, setHistory] = useState<Piece[][]>([]);
  const [future, setFuture] = useState<Piece[][]>([]);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [notes, setNotes] = useState("");
  const [name, setName] = useState("Mi diseño AUREO");

  const code = useMemo(
    () =>
      `AU-${pieces
        .map((p) => PIECE_ORDER.indexOf(p.type).toString(36))
        .join("")
        .toUpperCase()}-${String(pieces.length).padStart(2, "0")}`,
    [pieces],
  );

  useEffect(() => {
    if (initial !== undefined) {
      const design = BASE_DESIGNS[initial];
      if (design) {
        setPieces(design.types.map((type, i) => ({ id: `initial-${i}`, type })));
        setCord(CORD_COLORS.find((c) => c.hex === design.color) || CORD_COLORS[0]);
        setName(`Inspiración ${design.name}`);
      }
      return;
    }

    try {
      const shared = new URLSearchParams(window.location.hash.slice(1)).get("design");
      const raw = shared || window.localStorage.getItem(STORAGE_KEYS.customDesign);
      if (!raw) return;

      const saved = JSON.parse(raw) as {
        pieces?: Piece[];
        cord?: CordColor | [string, string];
        name?: string;
        notes?: string;
        wristSize?: string;
      };

      if (
        !Array.isArray(saved.pieces) ||
        !saved.pieces.every(
          (p) =>
            p &&
            typeof p.id === "string" &&
            Object.prototype.hasOwnProperty.call(PIECE_INFO, p.type),
        )
      ) {
        return;
      }

      const savedHex = Array.isArray(saved.cord) ? saved.cord[1] : saved.cord?.hex;
      const foundCord = CORD_COLORS.find((c) => c.hex === savedHex);
      if (!foundCord) return;

      setPieces(saved.pieces.map((p, i) => ({ type: p.type, id: `restored-${i}` })));
      setCord(foundCord);
      if (typeof saved.name === "string") setName(saved.name);
      if (typeof saved.notes === "string") setNotes(saved.notes);
      if (typeof saved.wristSize === "string" && WRIST_SIZES.includes(saved.wristSize)) {
        setWristSize(saved.wristSize);
      }
    } catch {
      /* Ignora datos guardados inválidos para no interrumpir el diseñador. */
    }
  }, [initial]);

  useEffect(() => {
    if (selected && !pieces.some((p) => p.id === selected)) {
      setSelected(undefined);
    }
  }, [pieces, selected]);

  useEffect(() => {
    if (!summaryOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSummaryOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [summaryOpen]);

  const commit = (next: Piece[]) => {
    setHistory((h) => [...h.slice(-19), pieces]);
    setPieces(next);
    setFuture([]);
  };

  const addPiece = (type: PieceType) => commit([...pieces, { id: createId(), type }]);

  const removeSelected = () => {
    if (!selected) return;
    commit(pieces.filter((p) => p.id !== selected));
    setSelected(undefined);
  };

  const duplicateSelected = () => {
    const piece = pieces.find((x) => x.id === selected);
    if (piece) addPiece(piece.type);
  };

  const moveSelected = (dir: -1 | 1) => {
    const idx = pieces.findIndex((p) => p.id === selected);
    if (idx < 0 || idx + dir < 0 || idx + dir >= pieces.length) return;
    const next = [...pieces];
    [next[idx], next[idx + dir]] = [next[idx + dir], next[idx]];
    commit(next);
  };

  const undo = () => {
    const prev = history.at(-1);
    if (!prev) return;
    setFuture((f) => [pieces, ...f]);
    setPieces(prev);
    setHistory((h) => h.slice(0, -1));
  };

  const redo = () => {
    const next = future[0];
    if (!next) return;
    setHistory((h) => [...h, pieces]);
    setPieces(next);
    setFuture((f) => f.slice(1));
  };

  const makeSymmetric = () => {
    const mid = pieces.find((p) => CENTER_CHARM_TYPES.includes(p.type));
    const side = pieces
      .filter((p) => p.id !== mid?.id)
      .slice(0, Math.floor(pieces.length / 2));
    const mirrored: Piece[] = [
      ...side,
      ...(mid ? [mid] : []),
      ...side
        .slice()
        .reverse()
        .map((p) => ({ ...p, id: createId() })),
    ];
    commit(mirrored);
  };

  const convertMetal = (target: "gold" | "silver") => {
    const map = target === "silver" ? GOLD_TO_SILVER_MAP : SILVER_TO_GOLD_MAP;
    const converted = pieces.map((p) => ({
      ...p,
      type: map[p.type] ?? p.type,
    }));
    commit(converted);
    setCategory(target === "silver" ? "Plata 925" : "Oro 18K");
    notify(
      target === "silver"
        ? "Diseño convertido a Plata Ley 925"
        : "Diseño convertido a Oro 18K",
    );
  };

  const saveDesign = () => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.customDesign,
        JSON.stringify({ pieces, cord, wristSize, name, notes, code }),
      );
      notify("Diseño guardado en este dispositivo");
    } catch {
      notify("No se pudo guardar el diseño en este dispositivo");
    }
  };

  const shareDesign = async () => {
    try {
      const url = new URL(window.location.href);
      url.hash = new URLSearchParams({
        design: JSON.stringify({ pieces, cord, wristSize, name, notes }),
      }).toString();
      await navigator.clipboard.writeText(url.toString());
      notify("Enlace de diseño copiado");
    } catch {
      notify("No se pudo copiar el enlace. Puedes guardar tu diseño.");
    }
  };

  const counts = PIECE_ORDER.map((type) => ({
    type,
    name: PIECE_INFO[type].name,
    count: pieces.filter((p) => p.type === type).length,
  })).filter((x) => x.count > 0);

  const sequence = pieces.map((p) => PIECE_INFO[p.type].short).join(" – ");
  const metalMode = detectDesignMetal(pieces);
  const metalSummary = getDesignMetalLabel(pieces);

  const designOrderData: CustomBraceletOrderData = {
    code,
    name: name.trim() || "Mi diseño AUREO",
    metalSummary,
    cordName: cord.name,
    cordHex: cord.hex,
    wristSize,
    pieces,
    sequence,
    componentSummary: counts.map((c) => `${c.name}: ${c.count}`),
    notes,
  };

  const waHref = buildWhatsAppUrl(buildCustomBraceletMessage(designOrderData));
  const selectedPiece = pieces.find((p) => p.id === selected);

  return (
    <main className="designer-page">
      <div className="designer-top">
        <div>
          <span className="eyebrow">EL ESTUDIO AUREO · ORO 18K Y PLATA 925</span>
          <h1>Diseña tu manilla</h1>
        </div>
        <div className="designer-steps">
          <span className="active">1 Metal y cordón</span>
          <i />
          <span className="active">2 Composición</span>
          <i />
          <span className={summaryOpen ? "active" : ""}>3 Pedido WhatsApp</span>
        </div>
        <div className="designer-actions">
          <button type="button" onClick={saveDesign}>
            <Icon name="bag" size={16} /> Guardar
          </button>
          <button type="button" onClick={shareDesign}>
            <Icon name="share" size={16} /> Compartir
          </button>
        </div>
      </div>

      <div className="designer-workspace">
        <aside className="library">
          <h2>Biblioteca</h2>
          <p>Combina balines y dijes 100% certificados en Oro 18K o Plata 925.</p>

          <div className="library-tabs">
            {Object.keys(PIECE_LIBRARY).map((cat) => (
              <button
                type="button"
                className={category === cat ? "active" : ""}
                onClick={() => setCategory(cat)}
                key={cat}
              >
                {cat}
                <Icon name="arrow" size={15} />
              </button>
            ))}
          </div>

          <div className="component-list">
            {PIECE_LIBRARY[category].map((type) => (
              <button type="button" key={type} onClick={() => addPiece(type)}>
                <span className={`piece-demo piece-${type}`}>{getPieceGlyph(type)}</span>
                <span>
                  <b>{PIECE_INFO[type].name}</b>
                  <small>{PIECE_INFO[type].subtitle}</small>
                </span>
                <i>
                  <Icon name="plus" size={16} />
                </i>
              </button>
            ))}
          </div>

          <div className="base-picker">
            <h3>Color del cordón</h3>
            <div>
              {CORD_COLORS.map((c) => (
                <button
                  type="button"
                  className={cord.name === c.name ? "active" : ""}
                  onClick={() => setCord(c)}
                  key={c.name}
                  title={c.name}
                >
                  <span style={{ background: c.hex }} />
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="size-picker">
            <div className="option-head">
              <span>Talla de muñeca</span>
              <button
                type="button"
                className="size-guide-trigger"
                onClick={() => openSizeGuide("bracelets")}
              >
                <Icon name="ruler" size={13} /> Guía
              </button>
            </div>
            <select
              aria-label="Talla de muñeca"
              value={wristSize}
              onChange={(e) => setWristSize(e.target.value)}
            >
              {WRIST_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        </aside>

        <section className="canvas">
          <div className="canvas-toolbar">
            <div className="metal-quick-switch" role="group" aria-label="Cambiar metal del diseño">
              <button
                type="button"
                className={metalMode === "gold" ? "active" : ""}
                onClick={() => convertMetal("gold")}
                title="Cambiar componentes a Oro 18K"
              >
                Oro 18K
              </button>
              <button
                type="button"
                className={metalMode === "silver" ? "active" : ""}
                onClick={() => convertMetal("silver")}
                title="Cambiar componentes a Plata Ley 925"
              >
                Plata 925
              </button>
            </div>
            <div>
              <button type="button" onClick={undo} disabled={!history.length} title="Deshacer">
                <Icon name="undo" size={18} />
              </button>
              <button type="button" onClick={redo} disabled={!future.length} title="Rehacer">
                <Icon name="redo" size={18} />
              </button>
              <button
                type="button"
                onClick={() => commit([])}
                disabled={pieces.length === 0}
                title="Limpiar lienzo"
              >
                <Icon name="trash" size={18} />
              </button>
            </div>
          </div>

          <div className="canvas-center">
            <span className="canvas-hint">Toca una pieza para moverla, duplicarla o eliminarla</span>
            <BraceletVisual
              pieces={pieces}
              cord={cord.hex}
              selected={selected}
              onSelect={setSelected}
            />
            <div className="canvas-shadow" />
            {pieces.length === 0 && (
              <button type="button" className="empty-add" onClick={() => addPiece("gold-sm")}>
                <Icon name="plus" size={16} /> Añadir primera pieza
              </button>
            )}
          </div>

          <div className="piece-editor">
            <span>
              {selectedPiece ? PIECE_INFO[selectedPiece.type].name : "Ninguna pieza seleccionada"}
            </span>
            <div>
              <button type="button" disabled={!selected} onClick={() => moveSelected(-1)}>
                ← Mover
              </button>
              <button type="button" disabled={!selected} onClick={() => moveSelected(1)}>
                Mover →
              </button>
              <button type="button" disabled={!selected} onClick={duplicateSelected}>
                Duplicar
              </button>
              <button type="button" disabled={!selected} onClick={removeSelected}>
                Eliminar
              </button>
            </div>
          </div>
        </section>

        <aside className="design-summary">
          <span className="eyebrow">TU COMPOSICIÓN</span>
          <h2>{pieces.length} componentes</h2>
          <p className="design-code">{code}</p>

          <div className="summary-list">
            <div>
              <span>Metal</span>
              <b>{metalMode === "both" ? "Oro 18K + Plata 925" : metalMode === "silver" ? "Plata 925" : "Oro 18K"}</b>
            </div>
            <div>
              <span>Cordón</span>
              <b>{cord.name}</b>
            </div>
            <div>
              <span>Talla</span>
              <b>{wristSize.split(" · ")[0]}</b>
            </div>
            {counts.map((c) => (
              <div key={c.type}>
                <span>{c.name}</span>
                <b>{c.count}</b>
              </div>
            ))}
          </div>

          <button type="button" className="symmetry" onClick={makeSymmetric}>
            Crear composición simétrica
          </button>

          <div className="sequence">
            <span>ORDEN DE PIEZAS</span>
            <p>{sequence || "Añade piezas para comenzar."}</p>
          </div>

          <div className="quote-note">
            Material 100% certificado ({metalSummary}): tu manilla personalizada incluye tarjeta
            física de autenticidad al momento de la compra.
          </div>

          <button
            type="button"
            className="btn gold-btn full"
            disabled={pieces.length === 0}
            onClick={() => setSummaryOpen(true)}
          >
            Revisar y pedir <Icon name="arrow" size={16} />
          </button>
        </aside>
      </div>

      {/* Mobile touch dock: quick categories, pieces, cord & wrist size */}
      <div className="mobile-component-dock">
        <div className="mobile-cat-row">
          {Object.keys(PIECE_LIBRARY).map((cat) => (
            <button
              type="button"
              className={category === cat ? "active" : ""}
              onClick={() => setCategory(cat)}
              key={cat}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="mobile-pieces">
          {PIECE_LIBRARY[category].map((type) => (
            <button type="button" onClick={() => addPiece(type)} key={type}>
              <span className={`piece-demo piece-${type}`}>{getPieceGlyph(type)}</span>
              <small>{PIECE_INFO[type].short}</small>
            </button>
          ))}
        </div>
        <div className="mobile-dock-footer">
          <button
            type="button"
            className="btn outline-dark"
            onClick={() => openSizeGuide("bracelets")}
          >
            <Icon name="ruler" size={15} /> Talla
          </button>
          <button
            type="button"
            className="btn gold-btn"
            disabled={pieces.length === 0}
            onClick={() => setSummaryOpen(true)}
          >
            Revisar diseño ({pieces.length})
          </button>
        </div>
      </div>

      <div className="designer-cert-wrap">
        <GoldCertificateBanner variant="banner" context="designer" />
      </div>

      {summaryOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setSummaryOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Resumen de tu manilla personalizada"
        >
          <div className="summary-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSummaryOpen(false)}
              aria-label="Cerrar resumen"
            >
              <Icon name="close" />
            </button>
            <span className="eyebrow">LISTO PARA PEDIR O COTIZAR</span>
            <h2>Tu diseño, en detalle</h2>
            <p>Comprueba tu composición antes de enviarla por WhatsApp o añadirla a tu bolsa.</p>

            <BraceletVisual pieces={pieces} cord={cord.hex} compact />

            <div className="modal-grid">
              <label>
                Nombre del diseño
                <input value={name} onChange={(e) => setName(e.target.value)} />
              </label>
              <div>
                <span>Código y metal</span>
                <b>
                  {code} · {metalSummary}
                </b>
              </div>
              <div>
                <span>Color del cordón</span>
                <b>{cord.name}</b>
              </div>
              <label>
                Talla de muñeca
                <select value={wristSize} onChange={(e) => setWristSize(e.target.value)}>
                  {WRIST_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="notes">
              Observaciones
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Empaque de regalo, ajustes o indicaciones para nuestro equipo..."
              />
            </label>

            <div className="sequence modal-sequence">
              <span>SECUENCIA ({pieces.length} PIEZAS)</span>
              <p>{sequence}</p>
            </div>

            <div className="quote-note">
              Material 100% certificado ({metalSummary}) · Incluye tarjeta física de autenticidad al
              realizar tu compra. Confirmamos el valor final contigo por WhatsApp.
            </div>

            <div className="modal-actions">
              <a
                className="btn gold-btn full"
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" size={18} /> Cotizar / pedir ahora por WhatsApp
              </a>
              <button
                type="button"
                className="btn dark-btn full"
                onClick={() => {
                  onAddCustomToOrder(designOrderData);
                  setSummaryOpen(false);
                }}
              >
                <Icon name="bag" size={18} /> Añadir diseño a mi bolsa de pedido
              </button>
              <button type="button" className="save-button" onClick={saveDesign}>
                <Icon name="check" size={16} /> Guardar diseño en este dispositivo
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
