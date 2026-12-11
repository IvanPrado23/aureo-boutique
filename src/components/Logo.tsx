import { STORE_CONFIG } from "../config/store";

interface LogoProps {
  dark?: boolean;
  onClick?: () => void;
}

export function Logo({ dark = false, onClick }: LogoProps) {
  return (
    <button
      type="button"
      className={`logo ${dark ? "logo-light" : ""}`}
      onClick={onClick}
      aria-label={`${STORE_CONFIG.brandName} Inicio`}
    >
      <img
        src="/images/logo-aureo.png"
        alt={`${STORE_CONFIG.brandName} ${STORE_CONFIG.brandTagline}`}
        className="logo-img"
        draggable={false}
      />
    </button>
  );
}
