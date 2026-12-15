import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ShieldCheck, Landmark, Cpu, ChevronRight } from "lucide-react";
import { frameworks } from "./content";
import "./knowledge.css";

const symbols = [ShieldCheck, Landmark, Cpu];
const face =
  "M15 72 Q5 67 15 62 L130 9 Q140 4 150 9 L265 62 Q275 67 265 72 L150 125 Q140 130 130 125 Z";

function Layer({ index }: { index: number }) {
  const Icon = symbols[index];
  return (
    <svg className="layer-art" viewBox="0 0 280 150" aria-hidden="true">
      <defs>
        <linearGradient id={"surface" + index} x1="0" y1="0" x2=".8" y2="1">
          <stop stopColor="currentColor" stopOpacity=".04" />
          <stop offset=".55" stopColor="currentColor" stopOpacity=".24" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".08" />
        </linearGradient>
      </defs>
      <g className="layer-solid">
        <path
          d="M10 67V81Q10 84 15 86L130 139Q140 144 150 139L265 86Q270 84 270 81V67"
          fill="var(--background-secondary)"
        />
        <path
          d="M10 67V81Q10 84 15 86L130 139Q140 144 150 139L265 86Q270 84 270 81V67Z"
          fill="currentColor"
          opacity=".2"
        />
        <path d={face} fill="var(--background-secondary)" />
        <path d={face} fill={"url(#surface" + index + ")"} />
        <path
          d={face}
          transform="translate(21 10) scale(.85)"
          opacity=".45"
          strokeDasharray="2 4"
        />
        <g opacity=".45">
          {[-1, 1].map((sign) => (
            <g key={sign} transform={"translate(140 67) scale(" + sign + " 1)"}>
              <path d="M38 0H96 M32 -9H54L67 -15 M32 9H54L67 15" />
              {[-15, 0, 15].map((y) => (
                <circle
                  key={y}
                  cx={y ? 67 : 96}
                  cy={y}
                  r="2"
                  fill="currentColor"
                />
              ))}
            </g>
          ))}
        </g>
        <g transform="translate(140 67) scale(1 .8)">
          <Icon x="-28" y="-28" width="56" height="56" strokeWidth={1.45} />
        </g>
        <path
          className="layer-glint"
          d={face}
          pathLength="100"
          strokeDasharray="12 88"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}

export function Knowledge() {
  const [active, set] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const calm = useReducedMotion();
  return (
    <div className="knowledge-layout">
      <div
        className="knowledge-stack"
        role="tablist"
        aria-label="Knowledge areas"
        aria-orientation="vertical"
      >
        {frameworks.map((area, i) => (
          <button
            key={area.label}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={"area-" + i}
            aria-controls={"knowledge-" + i}
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            onClick={() => set(i)}
            onKeyDown={(e) => {
              const next = new Map([
                ["ArrowDown", i + 1],
                ["ArrowUp", i - 1],
                ["Home", 0],
                ["End", frameworks.length - 1],
              ]).get(e.key);
              if (next === undefined) return;
              e.preventDefault();
              const n = (next + frameworks.length) % frameworks.length;
              set(n);
              tabs.current[n]?.focus();
            }}
          >
            <Layer index={i} />
            <span className="layer-wire" />
            <span className="layer-name">
              {area.label}
              <ChevronRight aria-hidden />
            </span>
          </button>
        ))}
      </div>
      {frameworks.map((area, i) => (
        <div
          key={area.label}
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={"area-" + i}
          id={"knowledge-" + i}
          hidden={active !== i}
          className="knowledge-panel"
        >
          {active === i && (
            <motion.div
              initial={calm ? false : { opacity: 0, y: 9 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: calm ? 0 : 0.32 }}
            >
              <h3>{area.title}</h3>
              <p>{area.description}</p>

              {area.groups.map(([label, items]) => (
                <div className="knowledge-group" key={label}>
                  {label && <h4>{label}</h4>}
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
}
