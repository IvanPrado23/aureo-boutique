import { BraceletVisual } from "../components/BraceletVisual";
import { GoldCertificateBanner } from "../components/GoldCertificateBanner";
import { Icon } from "../components/Icon";
import { BASE_DESIGNS, CORD_COLORS, PIECE_INFO } from "../data/designer";
import type { Page } from "../types";
import { buildCustomBraceletMessage, buildWhatsAppUrl } from "../utils/whatsapp";

interface DesignsPageProps {
  navigate: (p: Page) => void;
  setInitial: (index: number) => void;
}

export function DesignsPage({ navigate, setInitial }: DesignsPageProps) {
  return (
    <main className="simple-page designs-page">
      <div className="simple-hero">
        <span className="eyebrow">INSPIRACIÓN AUREO · ORO 18K Y PLATA 925</span>
        <h1>Diseños con una historia</h1>
        <p>
          Comienza con una composición creada por nuestro estudio en oro 18K o plata ley 925 100%
          certificados, personalízala a tu gusto y recíbela con su tarjeta física de autenticidad.
        </p>
      </div>

      <div className="catalog-cert-wrap">
        <GoldCertificateBanner variant="banner" context="bracelets" />
      </div>

      <div className="design-card-grid">
        {BASE_DESIGNS.map((design, i) => {
          const cord = CORD_COLORS.find((c) => c.hex === design.color) ?? CORD_COLORS[0];
          const pieces = design.types.map((type, j) => ({ id: `${i}-${j}`, type }));
          const countsMap = design.types.reduce<Record<string, number>>((acc, t) => {
            const label = PIECE_INFO[t].name;
            acc[label] = (acc[label] ?? 0) + 1;
            return acc;
          }, {});
          const waHref = buildWhatsAppUrl(
            buildCustomBraceletMessage({
              code: `AU-BASE-${String(i + 1).padStart(2, "0")}`,
              name: `Colección ${design.name}`,
              metalSummary: design.metalLabel,
              cordName: cord.name,
              cordHex: cord.hex,
              wristSize: "Ajustable (estándar)",
              pieces,
              sequence: design.types.map((t) => PIECE_INFO[t].short).join(" – "),
              componentSummary: Object.entries(countsMap).map(([k, v]) => `${k}: ${v}`),
              notes: "Diseño base de la galería de colecciones.",
            }),
          );

          return (
            <article key={design.name}>
              <div className="design-preview">
                <BraceletVisual pieces={pieces} cord={design.color} compact />
              </div>
              <div className="design-card-body">
                <span>
                  DISEÑO {String(i + 1).padStart(2, "0")} · {design.metalLabel.toUpperCase()}
                </span>
                <h2>{design.name}</h2>
                <p className="design-desc">{design.description}</p>
                <p className="design-seq">
                  {design.types.map((t) => PIECE_INFO[t].short).join(" · ")}
                </p>
                <div className="design-card-links">
                  <button
                    type="button"
                    className="text-link dark"
                    onClick={() => {
                      setInitial(i);
                      navigate("designer");
                    }}
                  >
                    Personalizar <Icon name="arrow" size={15} />
                  </button>
                  <a
                    className="design-wa-link"
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="whatsapp" size={15} /> Cotizar
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
