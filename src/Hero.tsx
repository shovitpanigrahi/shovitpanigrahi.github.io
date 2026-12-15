import { useConstellations } from "./constellations";
import {
  Component,
  lazy,
  Suspense,
  useState,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { motion, useReducedMotion } from "motion/react";
import { Globe2, TerminalSquare, RotateCcw, Pause, Play } from "lucide-react";
import { introCopy, transcript, linkedin, cert, skills } from "./content";
import { MagneticButton } from "./ui";

const Globe = lazy(() => import("./Globe"));
function Diagram() {
  return (
    <svg viewBox="0 0 400 400" className="diagram">
      <g transform="rotate(-20 200 200)">
        {[170, 145, 92, 44].map((r) => (
          <ellipse key={r} cx="200" cy="200" rx={r} ry="170" />
        ))}
        {[100, 150, 200, 250, 300].map((y) => (
          <ellipse
            key={y}
            cx="200"
            cy={y}
            rx={Math.sqrt(170 ** 2 - (200 - y) ** 2)}
            ry="22"
          />
        ))}
        <ellipse cx="200" cy="200" rx="209" ry="64" />
        <circle cx="200" cy="200" r="181" strokeDasharray="1 6" />
      </g>
    </svg>
  );
}
class Fallback extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Diagram /> : this.props.children;
  }
}
function CyberNetwork({
  light,
  paused,
  pause,
}: {
  light: boolean;
  paused: boolean;
  pause: (v: boolean) => void;
}) {
  const holder = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false),
    [active, setActive] = useState(true);
  const reduced = useReducedMotion();
  useEffect(() => {
    const mq = matchMedia("(min-width: 941px) and (pointer:fine)");
    const check = () =>
      setReady(
        !reduced &&
          mq.matches &&
          !!document.createElement("canvas").getContext("webgl2"),
      );
    check();
    mq.addEventListener("change", check);
    let visible = true;
    const update = () => setActive(visible && !document.hidden);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    io.observe(holder.current!);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
      mq.removeEventListener("change", check);
    };
  }, [reduced]);
  return (
    <div className="network" ref={holder}>
      <div className="sphere" aria-hidden>
        {ready ? (
          <Fallback>
            <Suspense fallback={<Diagram />}>
              <Globe
                light={light}
                active={active && !paused}
                onFail={() => setReady(false)}
              />
            </Suspense>
          </Fallback>
        ) : (
          <Diagram />
        )}
      </div>
      {["Trust", "Governance", "Risk", "Security"].map((t, i) => (
        <a className="node" key={t} href={"#skill" + [0, 1, 7, 6][i]}>
          {t}
          <em>{skills[[0, 1, 3, 5][i]].title} ↗</em>
        </a>
      ))}
      {!reduced && (
        <button
          className="pause"
          aria-label={paused ? "Resume network" : "Pause network"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      )}
    </div>
  );
}

const resume = "./assets/resume/Shovit-Panigrahi.pdf";
type Props = { light: boolean; toggle: () => void };
const commands = new Map([
  [
    "whoami",
    "Shovit Panigrahi · Corporate Information Security Analyst at Nike",
  ],
  ["experience", "Nike · KPMG · EY Global Delivery Services"],
  ["skills", skills.map((s) => s.title).join(", ")],
  ["certificates", cert.map((c) => c.title).join("\n")],
  ["contact", "connectshovit@gmail.com · " + linkedin],
  ["about", introCopy],
  [
    "education",
    "IGNOU · M.Sc. Information Security (in progress) · PG Certificate in Cyber Law · PG Diploma in Information Security",
  ],
  ["certifications", cert.map((c) => c.title).join("\n")],
  ["resume", "Opening résumé (PDF)"],
  ["theme", "Theme switched."],
  ["clear", ""],
  [
    "help",
    "help whoami about skills experience education certifications certificates resume contact theme clear",
  ],
]);
function Terminal({ toggle }: Pick<Props, "toggle">) {
  const inputRef = useRef<HTMLInputElement>(null);
  const history = useRef<string[]>([]);
  const cursor = useRef(0);
  function execute(cmd: string) {
    if (!cmd) return;
    if (cmd === "theme") toggle();
    if (cmd === "resume") window.open(resume, "_blank", "noopener");
    cursor.current = history.current.push(cmd);
    setLog((old) =>
      cmd === "clear"
        ? ""
        : old +
          "\nshovit@security:~$ " +
          cmd +
          "\n" +
          (commands.get(cmd) ?? "Unknown command. Try help."),
    );
    if (inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.focus();
    }
  }
  const reduced = useReducedMotion();
  const [run, replay] = useState(0),
    [log, setLog] = useState(transcript);
  const [typing, setTyping] = useState(false);
  const screen = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced) {
      setLog(transcript);
      setTyping(false);
      return;
    }
    let n = 0;
    setTyping(true);
    const timer = setInterval(() => {
      const start = transcript.lastIndexOf("\n", n - 1) + 1;
      if (transcript.startsWith("shovit@", start)) n++;
      else
        n =
          transcript.indexOf("\n", n) < 0
            ? transcript.length
            : transcript.indexOf("\n", n) + 1;
      setLog(transcript.slice(0, n));
      if (n >= transcript.length) {
        clearInterval(timer);
        setTyping(false);
      }
    }, 24);
    return () => clearInterval(timer);
  }, [run, reduced]);
  useEffect(() => {
    if (screen.current) screen.current.scrollTop = screen.current.scrollHeight;
  }, [log, typing]);
  return (
    <div className="terminal">
      <div className="bar">
        <i />
        <i />
        <i />
        <span>shovit@security — bash</span>
        <button
          id="replay"
          aria-label="Replay terminal"
          onClick={() => replay(run + 1)}
        >
          <RotateCcw />
        </button>
      </div>
      <div
        className="screen"
        tabIndex={0}
        ref={screen}
        aria-label="Profile terminal"
        data-lenis-prevent
      >
        <pre>
          {log
            .split(/(shovit@security:~\$|\[OK\]|"\w+":)/)
            .map((s, i) => (i % 2 ? <strong key={i}>{s}</strong> : s))}
        </pre>
        {!typing && (
          <form
            id="shell"
            onSubmit={(e) => {
              e.preventDefault();
              execute(inputRef.current!.value.trim().toLowerCase());
            }}
          >
            <label>
              shovit@security:~${" "}
              <input
                ref={inputRef}
                onKeyDown={(e) => {
                  const field = e.currentTarget;
                  if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                    e.preventDefault();
                    cursor.current = Math.max(
                      0,
                      Math.min(
                        history.current.length,
                        cursor.current + (e.key === "ArrowUp" ? -1 : 1),
                      ),
                    );
                    field.value = history.current[cursor.current] ?? "";
                  }
                  if (e.key === "Tab" && !e.shiftKey && field.value) {
                    const matches = [...commands.keys()].filter((k) =>
                      k.startsWith(field.value.toLowerCase()),
                    );
                    if (matches.length === 1 && matches[0] !== field.value) {
                      e.preventDefault();
                      field.value = matches[0];
                    }
                  }
                }}
                aria-label="Terminal command"
                placeholder="try help"
                maxLength={50}
                autoComplete="off"
              />
            </label>
          </form>
        )}
      </div>
      <div className="suggest">
        {["help", "skills", "experience", "contact"].map((c) => (
          <button key={c} disabled={typing} onClick={() => execute(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Hero({ light, toggle }: Props) {
  const [view, set] = useState(0),
    [paused, pause] = useState(false);
  useConstellations(light, paused);
  return (
    <section id="home">
      <canvas className="field" id="hero-network" aria-hidden />
      <div className="intro">
        <h1>
          {["Making security", "make business sense."].map((t) => (
            <span key={t} className="headline">
              {t}
            </span>
          ))}
        </h1>
        <div className="name">
          Hey, I'm <span>Shovit Panigrahi.</span>
        </div>
        <p>{introCopy}</p>
        <div className="actions">
          <MagneticButton href="#about" variant="primary">
            Get to know me
          </MagneticButton>
          <MagneticButton href={resume}>View résumé</MagneticButton>
          <MagneticButton href={linkedin} variant="linkedin">
            LinkedIn
          </MagneticButton>
        </div>
      </div>
      <div className="console">
        <div className="switch">
          {["Trust network", "Terminal"].map((t, i) => (
            <button key={t} aria-pressed={view === i} onClick={() => set(i)}>
              {i ? <TerminalSquare /> : <Globe2 />}
              {t}
            </button>
          ))}
        </div>
        <motion.div
          key={view}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 1 }}
        >
          {view === 1 ? (
            <Terminal toggle={toggle} />
          ) : (
            <CyberNetwork light={light} paused={paused} pause={pause} />
          )}
        </motion.div>
      </div>
    </section>
  );
}
