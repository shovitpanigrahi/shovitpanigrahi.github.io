import { useConstellations } from "./constellations";
import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Globe2, TerminalSquare, RotateCcw, Pause, Play } from "lucide-react";
import { introCopy, transcript, linkedin, cert, skills } from "./content";

import Globe from "./Globe";
function CyberNetwork({
  light,
  paused,
  pause,
}: {
  light: boolean;
  paused: boolean;
  pause: (v: boolean) => void;
}) {
  const reduced = useReducedMotion();
  return (
    <div className="network">
      <div className="sphere" aria-hidden>
        <Globe light={light} paused={paused || !!reduced} />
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
