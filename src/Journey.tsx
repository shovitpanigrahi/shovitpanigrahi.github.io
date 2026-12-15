import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  MapPin,
  CalendarDays,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { jobs } from "./content";
import "./journey.css";

const chapters = [...jobs].reverse();
type Job = (typeof chapters)[number];
function Chapter({ job }: { job: Job }) {
  return (
    <>
      <div className="career-meta">
        <h3>{job.org}</h3>
        <div className="position-title">{job.role}</div>
        {job.area && <div className="department">{job.area}</div>}
        <div className="career-date">
          <CalendarDays aria-hidden />
          {job.date}
        </div>
        <div className="career-city">
          <MapPin aria-hidden />
          {job.city}
        </div>
        <svg
          className="career-waves"
          viewBox="0 0 360 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {Array.from({ length: 15 }, (_, i) => (
            <path
              key={i}
              d={`M-5 ${40 + i * 4} C 85 ${150 - i * 7} 195 ${-75 + i * 10} 370 ${55 + i * 4}`}
            />
          ))}
        </svg>
      </div>
      <div className="career-text">
        <h4>{job.headline}</h4>
        <p>{job.story}</p>
        {job.award && (
          <div className="career-note">
            <Award aria-hidden />
            <div>
              <b>{job.award}</b>
              {job.reason}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
export function Journey() {
  const [active, setActive] = useState(chapters.length - 1);
  const [direction, setDirection] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const calm = useReducedMotion();
  const select = (index: number, focus = false) => {
    const next = (index + chapters.length) % chapters.length;
    setDirection(index > active ? 1 : -1);
    setActive(next);
    if (focus) tabs.current[next]?.focus({ preventScroll: true });
  };
  return (
    <>
      <div
        className="career-deck"
        role="region"
        aria-roledescription="carousel"
        aria-label="Professional experience"
        data-company={chapters[active].short}
      >
        <div className="career-controls">
          <div
            role="tablist"
            className="career-index"
            aria-label="Choose an organisation"
          >
            {chapters.map((job, i) => (
              <button
                key={job.short}
                ref={(node) => {
                  tabs.current[i] = node;
                }}
                role="tab"
                id={"company-" + i}
                aria-controls={"career-" + job.short.toLowerCase()}
                aria-selected={active === i}
                data-reached={i <= active}
                tabIndex={active === i ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => {
                  const keys = new Map([
                    ["ArrowLeft", i - 1],
                    ["ArrowRight", i + 1],
                    ["Home", 0],
                    ["End", chapters.length - 1],
                  ]);
                  const index = keys.get(e.key);
                  if (index !== undefined) {
                    e.preventDefault();
                    select(index, true);
                  }
                }}
              >
                {job.short}
                <small>
                  {job.date.endsWith("Present")
                    ? "Present"
                    : job.date.split(" ")[1]}
                </small>
              </button>
            ))}
            <div className="career-track" aria-hidden="true">
              <div
                className="career-fill"
                style={{
                  transform: "scaleX(" + (active + 0.5) / chapters.length + ")",
                }}
              />
            </div>
          </div>
          <div className="career-arrows">
            <button
              aria-label="Previous company"
              onClick={() => select(active - 1)}
            >
              <ArrowLeft aria-hidden />
            </button>
            <button
              aria-label="Next company"
              onClick={() => select(active + 1)}
            >
              <ArrowRight aria-hidden />
            </button>
          </div>
        </div>
        <div className="sr-only" role="status">
          {chapters[active].org}, {active + 1} of {chapters.length}
        </div>
        <div
          className="career-slides"
          onTouchStart={(e) => {
            const t = e.touches[0];
            touch.current =
              e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
          }}
          onTouchCancel={() => (touch.current = null)}
          onTouchEnd={(e) => {
            const start = touch.current;
            touch.current = null;
            if (!start) return;
            const dx = e.changedTouches[0].clientX - start.x,
              dy = e.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6)
              select(active + (dx < 0 ? 1 : -1));
          }}
        >
          {chapters.map((job, i) => (
            <div
              key={job.short}
              role="tabpanel"
              aria-labelledby={"company-" + i}
              id={"career-" + job.short.toLowerCase()}
              tabIndex={active === i ? 0 : -1}
              inert={active !== i}
              className="career-panel"
            >
              <motion.div
                key={String(active === i)}
                className="career-entry"
                initial={
                  calm || active !== i
                    ? false
                    : { opacity: 0, x: direction * 22 }
                }
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: calm ? 0 : 0.42,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Chapter job={job} />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
