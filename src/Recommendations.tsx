import { useState, useRef, useLayoutEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Linkedin,
  ChevronDown,
} from "lucide-react";
import { linkedin } from "./content";
import "./recommendations.css";

const reviews = [
  {
    initials: "KA",
    name: "Kenneth Ann Avila, ISLA, CSLM",
    role: "Third Party Risk Management Manager at EY",
    date: "October 2024",
    relation: "Direct manager",
    excerpt:
      "Having worked with Shovit for nearly two years, I've had the opportunity to witness firsthand his exceptional professional maturity and dependability.",
    after:
      "Shovit is not only hardworking but also an invaluable team player, consistently demonstrating his willingness to support his colleagues and contribute to our collective success. His strong technical background in information security and cybersecurity is evident in his approach to challenges, where he applies his knowledge and skills to navigate complex issues effectively. Shovit's ability to blend technical expertise with a collaborative spirit, makes him a remarkable asset to any team or project in the realm of information security and cybersecurity.",
    partial: true,
  },
  {
    initials: "JK",
    name: "Jeyapriya K",
    role: "Senior Controls & Compliance Ops Advisor at Shell",
    date: "March 2026",
    relation: "Senior colleague",
    before:
      "It has been a pleasure working with Shovit who is a quick learner, consistently demonstrates a strong willingness to grow and develop in his role.",
    excerpt:
      "What stands out about Shovit is his openness to constructive feedback and his ability to turn it into meaningful improvement.",
    after:
      "I also admire the way he sets clear boundaries while maintaining professionalism, an important trait for sustaining effectiveness in a corporate environment. I wish Shovit continued success and all the very best in his future endeavors.",
  },
  {
    initials: "JC",
    name: "Johnny Chen",
    role: "Cyber Security Consultant at EY",
    date: "May 2025",
    relation: "Senior colleague",
    before:
      "I had the pleasure of working with Shovit and was consistently impressed by his initiative, professionalism, and passion for cybersecurity and GRC.",
    excerpt:
      "From day one, Shovit demonstrated a strong understanding of risk management principles and took ownership of his work, often going above and beyond to identify potential gaps and offer proactive solutions.",
    after:
      "What truly sets Shovit apart is his dedication to continuous learning. Whether it was pursuing relevant certifications, staying up to date with evolving compliance frameworks, or sharing insights with the team, he always looked for ways to grow and elevate the quality of his work. His self-motivation and curiosity made him a key contributor in a multitude of assessments.",
    partial: true,
  },
  {
    initials: "MB",
    name: "Mitakshi Bhatt",
    role: "Cyber Security Analyst at EYGDS · Third Party Risk Management",
    date: "January 2024",
    relation: "Teammate",
    before:
      "I had the pleasure of working with Shovit Panigrahi at EYGDS. I have been consistently impressed by their ability as a Security Analyst.",
    excerpt:
      "Their keen understanding of security protocols, along with their skill in assessing and mitigating third-party risks has been vital to our project.",
    after:
      "They've shown great dedication, ensuring our team constantly strives towards excellence. I highly recommend Shovit for future roles within the security analysis and risk management field.",
  },
  {
    initials: "NM",
    name: "Nisha Menon",
    role: "Cyber Security Analyst",
    date: "September 2023",
    relation: "Teammate",
    before:
      "I have the privilege of collaborating with Shovit, an outstanding information security analyst who is currently working with me. His consistent impressive contributions to projects related to risk assessment, remediation, and security consultation have been truly remarkable.",
    excerpt:
      "Shovit's dedication to achieving results and his collaborative nature have made him an invaluable member of our team.",
    after:
      "I highly recommend Shovit for any role in the field of information security, as he unquestionably brings immense expertise and value to any organization.",
  },
];
export function Recommendations() {
  const [index, setIndex] = useState(0),
    [expanded, expand] = useState(false);
  const start = useRef<React.Touch | null>(null);

  const stage = useRef<HTMLDivElement>(null);
  const height = useRef(0);
  const [direction, setDirection] = useState(1);
  function rememberHeight() {
    height.current = stage.current?.getBoundingClientRect().height ?? 0;
  }
  useLayoutEffect(() => {
    const el = stage.current;
    if (
      !el ||
      !height.current ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const previous = height.current;
    height.current = 0;
    el.getAnimations().forEach((animation) => animation.cancel());
    const next = el.getBoundingClientRect().height;
    if (Math.abs(next - previous) > 1)
      el.animate([{ height: previous + "px" }, { height: next + "px" }], {
        duration: 420,
        easing: "cubic-bezier(.22,1,.36,1)",
      });
  }, [expanded, index]);
  const select = (n: number) => {
    if (n === index) return;
    rememberHeight();
    setDirection(n > index ? 1 : -1);
    if (stage.current?.contains(document.activeElement))
      stage.current.focus({ preventScroll: true });
    expand(false);
    setIndex((n + reviews.length) % reviews.length);
  };
  return (
    <div
      className="voices"
      role="region"
      aria-label="LinkedIn recommendations"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          select(index + (e.key === "ArrowLeft" ? -1 : 1));
        }
      }}
    >
      <div
        className="voice-stage"
        ref={stage}
        tabIndex={-1}
        data-direction={direction}
        aria-live="polite"
        aria-atomic="true"
        onTouchStart={(e) => {
          start.current = e.touches.length === 1 ? e.touches[0] : null;
        }}
        onTouchCancel={() => (start.current = null)}
        onTouchEnd={(e) => {
          const p = start.current;
          start.current = null;
          if (!p) return;
          const q = e.changedTouches[0],
            dx = q.clientX - p.clientX;
          if (
            Math.abs(dx) > 48 &&
            Math.abs(dx) > Math.abs(q.clientY - p.clientY) * 1.5
          )
            select(index + (dx < 0 ? 1 : -1));
        }}
      >
        {reviews.map((r, i) => {
          const open = i === index && expanded;
          return (
            <figure inert={i !== index} key={r.name} aria-hidden={i !== index}>
              <div className="voice-copy">
                <blockquote
                  id={"voice-" + i}
                  className={open ? "long-quote" : ""}
                >
                  {open && r.before && r.before + " "}
                  {r.excerpt}
                  {open && " " + r.after}
                  {open && r.partial && "…"}
                </blockquote>
                <button
                  className="voice-more"
                  aria-expanded={open}
                  aria-controls={"voice-" + i}
                  onClick={() => {
                    rememberHeight();
                    expand(!expanded);
                  }}
                >
                  {open ? "Read less" : "Read more"}
                  <ChevronDown aria-hidden />
                </button>
              </div>
              <figcaption>
                <div className="voice-seal" aria-hidden="true">
                  {r.initials}
                </div>
                <div>
                  <strong>{r.name}</strong>
                  {r.role}
                  <div>
                    {r.relation} · {r.date}
                  </div>
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>
      <div className="voice-controls">
        <div className="voice-track" aria-hidden>
          <div
            style={{
              transform: "scaleX(" + (index + 1) / reviews.length + ")",
            }}
          />
        </div>
        <div className="voice-people">
          {reviews.map((r, i) => (
            <button
              type="button"
              key={r.name}
              title={r.name}
              aria-label={"Show recommendation from " + r.name}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              {r.initials}
            </button>
          ))}
        </div>
        <div className="voice-pager">
          <button
            aria-label="Previous recommendation"
            onClick={() => select(index - 1)}
          >
            <ArrowLeft />
          </button>
          <div>
            <b key={index}>0{index + 1}</b> / 0{reviews.length}
          </div>
          <button
            aria-label="Next recommendation"
            onClick={() => select(index + 1)}
          >
            <ArrowRight />
          </button>
        </div>
        <a
          href={linkedin + "details/recommendations/"}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Linkedin aria-hidden />
          View all on LinkedIn
          <ArrowUpRight aria-hidden />
        </a>
      </div>
    </div>
  );
}
