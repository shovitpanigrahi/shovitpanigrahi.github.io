import type { ReactNode } from "react";
import { sections } from "./content";

export function AnimatedSection({
  index,
  children,
}: {
  index: number;
  children: ReactNode;
}) {
  const { id, label, title, accent, lead } = sections[index];
  return (
    <section id={id}>
      <div className="rule" />
      <small>{label}</small>
      <h2>
        {title}
        {accent && (
          <>
            {" "}
            <span className="accent-text">{accent}</span>
          </>
        )}
      </h2>
      {lead && <p className="section-lead">{lead}</p>}
      {children}
    </section>
  );
}
