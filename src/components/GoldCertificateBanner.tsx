import { Icon } from "./Icon";

interface GoldCertificateBannerProps {
  variant?: "banner" | "card";
  context?: "bracelets" | "accessories" | "designer" | "general";
  metal?: "gold" | "silver" | "both";
}

export function GoldCertificateBanner({
  variant = "banner",
  context = "general",
  metal = "both",
}: GoldCertificateBannerProps) {
  if (variant === "card") {
    const cardTitle =
      metal === "silver"
        ? "Plata Ley 925 · Material 100% certificado"
        : metal === "gold"
          ? "Oro 18K · Material 100% certificado"
          : "Oro 18K y Plata 925 · 100% certificados";

    return (
      <div
        className={`gold-cert-card ${metal === "silver" ? "gold-cert-card--silver" : ""}`}
        role="note"
        aria-label={`Certificación ${cardTitle}`}
      >
        <div className="gold-cert-card-icon">
          <Icon name="shield" size={22} />
        </div>
        <div>
          <strong>{cardTitle}</strong>
          <p>
            Esta pieza cuenta con certificación de autenticidad y se entrega acompañada de su{" "}
            <b>tarjeta física oficial de AUREO</b> que lo avala al momento de tu compra.
          </p>
        </div>
      </div>
    );
  }

  const heading =
    context === "bracelets"
      ? "Manillas en Oro 18K y Plata 925 · 100% certificadas"
      : context === "accessories"
        ? "Accesorios en Oro 18K y Plata 925 · 100% certificados"
        : context === "designer"
          ? "Diseña en Oro 18K o Plata Ley 925 certificados"
          : "Oro 18K y Plata 925 · 100% certificados con respaldo físico";

  const copy =
    context === "accessories"
      ? "Nuestras cadenas, anillos, dijes, aretes y combos en oro 18K y plata ley 925 están elaborados con material 100% certificado. Con cada compra recibes la tarjeta física oficial de AUREO que avala la autenticidad."
      : "Todos los balines, dijes y piezas en oro 18K y plata ley 925 de nuestras manillas y accesorios son 100% certificados. Al momento de comprar entregamos la tarjeta física oficial de AUREO que respalda el material de tu pieza.";

  return (
    <section
      className="gold-cert-banner"
      aria-label="Certificación de autenticidad en oro 18K y plata ley 925"
    >
      <div className="gold-cert-copy">
        <span className="eyebrow light">GARANTÍA DE AUTENTICIDAD · ORO 18K Y PLATA 925</span>
        <h2>{heading}</h2>
        <p>{copy}</p>
        <ul className="gold-cert-points">
          <li>
            <Icon name="shield" size={16} /> Material en <b>Oro 18K y Plata Ley 925</b> 100%
            certificado y verificado
          </li>
          <li>
            <Icon name="check" size={16} /> Entregamos <b>tarjeta física de certificación</b> al
            momento de cada compra
          </li>
          <li>
            <Icon name="check" size={16} /> Empaque de presentación AUREO listo para conservar o
            regalar
          </li>
        </ul>
      </div>

      <div className="gold-cert-visual" aria-hidden="true">
        <div className="cert-card-mockup">
          <div className="cert-card-head">
            <img src="/images/logo-aureo-icon.png" alt="" />
            <div>
              <span>CERTIFICADO DE AUTENTICIDAD</span>
              <b>AUREO · 18K &amp; 925</b>
            </div>
          </div>
          <div className="cert-card-body">
            <strong>MATERIAL 100% CERTIFICADO</strong>
            <p>
              Esta tarjeta avala la autenticidad de las piezas y componentes en Oro 18K y Plata Ley
              925 adquiridos en AUREO Boutique.
            </p>
          </div>
          <div className="cert-card-foot">
            <span>ENTREGADA EN CADA COMPRA</span>
            <i>18K · 925</i>
          </div>
        </div>
      </div>
    </section>
  );
}
