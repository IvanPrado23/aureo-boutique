import { Icon } from "./Icon";

interface GoldCertificateBannerProps {
  variant?: "banner" | "card";
  context?: "bracelets" | "accessories" | "designer" | "general";
}

export function GoldCertificateBanner({
  variant = "banner",
  context = "general",
}: GoldCertificateBannerProps) {
  if (variant === "card") {
    return (
      <div className="gold-cert-card" role="note" aria-label="Certificación de oro 18K">
        <div className="gold-cert-card-icon">
          <Icon name="shield" size={22} />
        </div>
        <div>
          <strong>Oro 18K · Material 100% certificado</strong>
          <p>
            Esta pieza cuenta con certificación de autenticidad y se entrega acompañada de su{" "}
            <b>tarjeta física que lo avala</b> al momento de tu compra.
          </p>
        </div>
      </div>
    );
  }

  const heading =
    context === "bracelets"
      ? "Manillas con oro 18K 100% certificado"
      : context === "accessories"
        ? "Accesorios en oro 100% certificado"
        : context === "designer"
          ? "Diseña con balines y dijes 100% certificados"
          : "Oro 18K 100% certificado con respaldo físico";

  const copy =
    context === "accessories"
      ? "Nuestras cadenas, dijes, aretes y piezas en oro están elaborados con material 100% certificado. Al realizar tu compra recibes la tarjeta física oficial de AUREO que avala la autenticidad del material."
      : "Todos los balines, dijes y componentes en oro de nuestras manillas y accesorios son 100% certificados. Con cada compra entregamos la tarjeta física de autenticidad AUREO que avala el material de tu pieza.";

  return (
    <section className="gold-cert-banner" aria-label="Certificación de autenticidad en oro 18K">
      <div className="gold-cert-copy">
        <span className="eyebrow light">GARANTÍA DE AUTENTICIDAD · ORO 18K</span>
        <h2>{heading}</h2>
        <p>{copy}</p>
        <ul className="gold-cert-points">
          <li>
            <Icon name="shield" size={16} /> Material en oro 100% certificado y verificado
          </li>
          <li>
            <Icon name="check" size={16} /> Incluye <b>tarjeta física de certificación</b> al momento
            de la compra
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
              <b>AUREO · ORO 18K</b>
            </div>
          </div>
          <div className="cert-card-body">
            <strong>MATERIAL 100% CERTIFICADO</strong>
            <p>
              Esta tarjeta avala la autenticidad de los componentes y piezas en oro adquiridos en
              AUREO Boutique.
            </p>
          </div>
          <div className="cert-card-foot">
            <span>ENTREGADA EN CADA COMPRA</span>
            <i>18K</i>
          </div>
        </div>
      </div>
    </section>
  );
}
