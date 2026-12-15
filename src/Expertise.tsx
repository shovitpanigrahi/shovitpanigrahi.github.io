import { useRef, useState, useEffect, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Network,
  Scale,
  BrainCircuit,
  Landmark,
  Activity,
  ShieldCheck,
  List,
  Radar,
  Pause,
  Play,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { cert, skills } from "./content";
import "./expertise.css";

const icons = [Network, Scale, BrainCircuit, Landmark, Activity, ShieldCheck];
const point = (angle: number, r: number) => ({
  x: 300 + r * Math.sin((angle * Math.PI) / 180),
  y: 300 - r * Math.cos((angle * Math.PI) / 180),
});
const nodes = skills.map((_, i) => point(i * 60, 201));
const polygon = (r: number) =>
  skills
    .map((_, i) => {
      const { x, y } = point(i * 60, r);
      return x + "," + y;
    })
    .join(" ");
const stars = Array.from({ length: 56 }, (_, i) =>
  point(i * 137.508, 92 + ((i * 53) % 190)),
);
const number = (n: number) => String(n + 1).padStart(2, "0");

function ShieldCore() {
  return (
    <div className="identity" aria-hidden="true">
      <svg viewBox="0 0 160 160" className="shield-core">
        <defs>
          <linearGradient id="shield-edge" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="var(--accent-primary)" />
            <stop offset="1" stopColor="var(--accent-secondary)" />
          </linearGradient>
          <linearGradient id="shield-face" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="var(--accent-primary)" stopOpacity=".32" />
            <stop
              offset="1"
              stopColor="var(--accent-secondary)"
              stopOpacity=".04"
            />
          </linearGradient>
        </defs>
        <g className="core-rim" stroke="url(#shield-edge)">
          <circle cx="80" cy="80" r="74" strokeDasharray="2 6" opacity=".45" />
          <circle
            cx="80"
            cy="80"
            r="68"
            strokeDasharray="47 24.21"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
        <g stroke="url(#shield-edge)" strokeLinejoin="round">
          <path
            d="M80 31Q99 44 120 47V75Q120 108 80 130Q40 108 40 75V47Q61 44 80 31Z"
            fill="url(#shield-face)"
            strokeWidth="3.4"
          />
          <path
            d="M80 42Q96 52 111 54V75Q111 101 80 119Q49 101 49 75V54Q64 52 80 42Z"
            opacity=".55"
          />
          <path
            d="M80 42L49 75M80 42L111 75M49 75L80 119L111 75"
            opacity=".22"
          />
        </g>
        <path
          d="M75 83a12 12 0 1 1 10 0l3 15H72Z"
          fill="url(#shield-edge)"
          stroke="none"
        />
      </svg>
    </div>
  );
}

function Orbit({ selected }: { selected: number }) {
  const source = nodes[selected];
  return (
    <svg className="orbit-map" viewBox="0 0 600 600" aria-hidden="true">
      <defs>
        <linearGradient id="sector-light" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="var(--accent-secondary)" stopOpacity=".03" />
          <stop
            offset="1"
            stopColor="var(--accent-primary)"
            stopOpacity=".19"
          />
        </linearGradient>
      </defs>
      <g
        className="bearing"
        style={{ transform: "rotate(" + selected * 60 + "deg)" }}
      >
        <path
          d="M175 83.5A250 250 0 0 1 425 83.5L300 300Z"
          stroke="none"
          fill="url(#sector-light)"
        />
        <path
          d="M175 83.5A250 250 0 0 1 425 83.5"
          strokeWidth="2"
          strokeLinecap="round"
          opacity=".7"
        />
      </g>
      <g className="scale-marks">
        {Array.from({ length: 120 }, (_, i) => (
          <path
            key={i}
            transform={"rotate(" + i * 3 + " 300 300)"}
            d={
              i % 10 === 0
                ? "M300 34v12"
                : i % 5 === 0
                  ? "M300 34v8"
                  : "M300 34v4"
            }
          />
        ))}
      </g>
      <g className="star-layer">
        {stars.map(({ x, y }, i) => (
          <circle key={i} cx={x} cy={y} r={i % 5 === 0 ? 2 : 1} />
        ))}
      </g>
      <g className="orbit-wheel">
        {[98, 144, 201, 250, 267].map((r, i) => (
          <circle
            key={r}
            cx="300"
            cy="300"
            r={r}
            pathLength={100}
            className={"ring ring-" + i}
          />
        ))}
        {[18, 109, 161, 252, 320].map((a, i) => {
          const p = point(a, i % 2 ? 250 : 144);
          return (
            <circle className="satellite" key={a} cx={p.x} cy={p.y} r={3} />
          );
        })}
      </g>
      <g className="spokes">
        {[110, 155, 201].map((r) => (
          <polygon key={r} points={polygon(r)} />
        ))}
        {nodes.map(({ x, y }, i) => (
          <line key={i} x1="300" y1="300" x2={x} y2={y} />
        ))}
      </g>
      <g key={selected} className="signal">
        <line x1="300" y1="300" x2={source.x} y2={source.y} className="beam" />
        <circle
          r={4}
          cx="300"
          cy="300"
          className="packet"
          style={
            {
              "--dx": source.x - 300 + "px",
              "--dy": source.y - 300 + "px",
            } as CSSProperties
          }
        />
      </g>
    </svg>
  );
}

export function Expertise() {
  const [selected, setSelected] = useState(0);
  const [paused, pause] = useState(false);
  const [list, setList] = useState(
    () => matchMedia("(max-width:359px)").matches || !window.SVGSVGElement,
  );
  const calm = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const seen = useInView(root, { once: true, amount: 0.1 });
  const visible = useInView(root);
  const [awake, setAwake] = useState(!document.hidden);
  const controls = useRef<(HTMLButtonElement | null)[]>([]);
  const skill = skills[selected];
  const choose = (i: number, focus = false) => {
    const next = (i + skills.length) % skills.length;
    setSelected(next);
    if (focus) controls.current[next]?.focus({ preventScroll: true });
  };
  useEffect(() => {
    const follow = (hash: string) => {
      const idx = skills.findIndex((s) => hash === "#skill" + s.anchor);
      if (idx >= 0) setSelected(idx);
    };
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>(
        'a[href^="#skill"]',
      );
      if (a) follow(a.hash);
    };
    const sync = () => follow(location.hash);
    const visibility = () => setAwake(!document.hidden);
    sync();
    window.addEventListener("hashchange", sync);
    document.addEventListener("click", click);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.removeEventListener("hashchange", sync);
      document.removeEventListener("click", click);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  return (
    <>
      <div
        ref={root}
        className="expertise"
        data-list={list}
        data-seen={seen}
        data-paused={paused || !visible || !awake}
      >
        {skills.map((s) => (
          <span
            key={s.anchor}
            id={"skill" + s.anchor}
            className="skill-anchor"
          />
        ))}
        <div className="map-tools">
          <span>Explore the connections.</span>
          <div>
            {!calm && !list && (
              <button
                aria-label={
                  paused
                    ? "Resume expertise animation"
                    : "Pause expertise animation"
                }
                onClick={() => pause(!paused)}
              >
                {paused ? <Play /> : <Pause />}
              </button>
            )}
            <button onClick={() => setList(!list)}>
              {list ? <Radar /> : <List />}
              {list ? "Radar" : "List"}
            </button>
          </div>
        </div>
        <div className="map-layout">
          <div
            className="skill-map"
            role="group"
            aria-label="Choose an expertise area"
            onPointerMove={(e) => {
              if (calm || paused || list || e.pointerType !== "mouse") return;
              const b = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty(
                "--px",
                ((e.clientX - b.left) / b.width - 0.5) * 14 + "px",
              );
              e.currentTarget.style.setProperty(
                "--py",
                ((e.clientY - b.top) / b.height - 0.5) * 14 + "px",
              );
            }}
            onPointerLeave={(e) => {
              e.currentTarget.style.removeProperty("--px");
              e.currentTarget.style.removeProperty("--py");
            }}
          >
            {!list && (
              <>
                <Orbit selected={selected} />
                <ShieldCore />
              </>
            )}
            {skills.map((s, i) => {
              const Icon = icons[i];
              return (
                <button
                  key={s.title}
                  className="primary-node"
                  ref={(el) => {
                    controls.current[i] = el;
                  }}
                  style={
                    {
                      "--x": nodes[i].x / 6 + "%",
                      "--y": nodes[i].y / 6 + "%",
                      "--order": i,
                    } as CSSProperties
                  }
                  aria-pressed={selected === i}
                  aria-label={s.title}
                  aria-controls="domain-panel"
                  onPointerMove={(e) => {
                    if (list || calm || paused || e.pointerType !== "mouse")
                      return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty(
                      "--pull-x",
                      Math.min(
                        4,
                        Math.max(
                          -4,
                          (e.clientX - rect.left - rect.width / 2) * 0.13,
                        ),
                      ) + "px",
                    );
                    e.currentTarget.style.setProperty(
                      "--pull-y",
                      Math.min(
                        4,
                        Math.max(
                          -4,
                          (e.clientY - rect.top - rect.height / 2) * 0.13,
                        ),
                      ) + "px",
                    );
                  }}
                  onPointerLeave={(e) => {
                    e.currentTarget.style.removeProperty("--pull-x");
                    e.currentTarget.style.removeProperty("--pull-y");
                  }}
                  onClick={() => choose(i)}
                  onKeyDown={(e) => {
                    const target = new Map([
                      ["ArrowRight", i + 1],
                      ["ArrowDown", i + 1],
                      ["ArrowLeft", i - 1],
                      ["ArrowUp", i - 1],
                      ["Home", 0],
                      ["End", skills.length - 1],
                    ]).get(e.key);
                    if (target !== undefined) {
                      e.preventDefault();
                      choose(target, true);
                    }
                  }}
                >
                  <span className="node-icon">
                    <Icon aria-hidden />
                  </span>
                  <span className="node-label">{list ? s.title : s.label}</span>
                </button>
              );
            })}
          </div>
          <div className="domain-details" id="domain-panel">
            <div className="domain-switch">
              <small>Expertise {number(selected)} / 06</small>
              <div>
                <button
                  aria-label="Previous expertise area"
                  onClick={() => choose(selected - 1)}
                >
                  <ArrowLeft />
                </button>
                <button
                  aria-label="Next expertise area"
                  onClick={() => choose(selected + 1)}
                >
                  <ArrowRight />
                </button>
              </div>
            </div>
            <div aria-live="polite" aria-atomic="true">
              <motion.div
                key={selected}
                initial={calm || paused ? false : { opacity: 0, y: 9 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32 }}
              >
                <h3>{skill.title}</h3>
                <p>
                  <strong>{skill.question}</strong> {skill.description}
                </p>
                <ol>
                  {skill.topics.map((name, i) => (
                    <li key={name}>
                      <span aria-hidden>{number(i)}</span>
                      {name}
                    </li>
                  ))}
                </ol>
                <div className="domain-credentials">
                  <small>
                    {skill.credentials.length > 1
                      ? "Related credentials"
                      : "Related credential"}
                  </small>
                  {skill.credentials.map((id) => {
                    const item = cert.find((c) => c.id === id)!;
                    return (
                      <a
                        key={id}
                        href={
                          "./assets/certificates/" +
                          id +
                          (id.startsWith("iso-") ? ".pdf" : ".png")
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.title}
                        <ArrowUpRight aria-hidden />
                      </a>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
