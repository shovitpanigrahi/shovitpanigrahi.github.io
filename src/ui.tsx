import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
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
export function MagneticButton({
  href,
  children,
  variant = "",
}: {
  href: string;
  children: ReactNode;
  variant?: string;
}) {
  const reduced = useReducedMotion();
  const [offset, set] = useState({ x: 0, y: 0 });
  return (
    <motion.a
      className={"btn " + variant}
      href={href}
      animate={offset}
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const b = e.currentTarget.getBoundingClientRect();
        set({
          x: (e.clientX - b.left - b.width / 2) * 0.085,
          y: (e.clientY - b.top - b.height / 2) * 0.18,
        });
      }}
      onPointerLeave={() => set({ x: 0, y: 0 })}
    >
      {children}{" "}
      {href.startsWith("#") ? (
        <ArrowDown size={18} />
      ) : (
        <ArrowUpRight size={18} />
      )}
    </motion.a>
  );
}
