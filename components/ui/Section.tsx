import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  surface?: boolean;
  reveal?: boolean;
  className?: string;
  ariaLabelledBy?: string;
  children: ReactNode;
}

export function Section({
  id,
  surface = false,
  reveal = true,
  className = "",
  ariaLabelledBy,
  children,
}: SectionProps) {
  const classes = [
    "section",
    surface ? "section--surface" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      id={id}
      className={classes}
      aria-labelledby={ariaLabelledBy}
      data-reveal={reveal ? "" : undefined}
    >
      <div className="container">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  id: string;
  title: string;
  lead?: string;
}

export function SectionHeader({ id, title, lead }: SectionHeaderProps) {
  return (
    <header className="section-header" data-reveal-item>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {lead ? <p className="section-lead">{lead}</p> : null}
    </header>
  );
}
