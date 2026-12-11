import { SOCIAL_PROFILES } from "../config/store";
import { Icon } from "./Icon";

interface SocialLinksProps {
  variant?: "compact" | "pills" | "dark";
  showLabels?: boolean;
}

export function SocialLinks({ variant = "compact", showLabels = false }: SocialLinksProps) {
  return (
    <div className={`social-links social-links--${variant}`} aria-label="Redes sociales">
      {SOCIAL_PROFILES.map((social) => (
        <a
          key={social.id}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${social.name} ${social.handle}`}
          title={`${social.name}: ${social.handle}`}
          className={`social-link social-link--${social.id}`}
        >
          <Icon name={social.id} size={variant === "compact" ? 15 : 17} />
          {showLabels && <span>{social.name}</span>}
        </a>
      ))}
    </div>
  );
}
