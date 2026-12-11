import type { ReactNode } from "react";

interface SectionTitleProps {
  eyebrow: string;
  title: string;
  text?: string;
  action?: ReactNode;
}

export function SectionTitle({ eyebrow, title, text, action }: SectionTitleProps) {
  return (
    <div className="section-title">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {action}
    </div>
  );
}
