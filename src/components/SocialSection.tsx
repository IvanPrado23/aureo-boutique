import { SOCIAL_PROFILES } from "../config/store";
import { Icon } from "./Icon";
import { SectionTitle } from "./SectionTitle";

interface SocialSectionProps {
  eyebrow?: string;
  title?: string;
  text?: string;
  compact?: boolean;
}

export function SocialSection({
  eyebrow = "COMUNIDAD AUREO",
  title = "Síguenos en nuestras redes",
  text = "Conoce lanzamientos, videos del taller artesanal, combinaciones de relojes y manillas 18K en Instagram, Facebook y TikTok.",
  compact = false,
}: SocialSectionProps) {
  return (
    <section className={`section social-section ${compact ? "social-section--compact" : ""}`}>
      <SectionTitle eyebrow={eyebrow} title={title} text={text} />
      <div className="social-grid">
        {SOCIAL_PROFILES.map((social) => (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`social-card social-card--${social.id}`}
          >
            <div className="social-card-top">
              <span className="social-card-icon">
                <Icon name={social.id} size={22} />
              </span>
              <span className="social-card-tag">{social.tagline}</span>
            </div>
            <h3>{social.name}</h3>
            <strong className="social-card-handle">{social.handle}</strong>
            <p>{social.description}</p>
            <span className="social-card-cta">
              {social.cta} <Icon name="external" size={14} />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
