import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  Layers3,
  Moon,
  Network,
  Sun,
} from "lucide-react";
import { linkedin } from "./content";
import "./navigation.css";

export const brand = (
  <a className="brand" href="#home" aria-label="Shovit Panigrahi — Home">
    <strong>Shovit</strong>
    <span aria-hidden="true">.</span>
  </a>
);
const destinations = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  {
    id: "work",
    label: "Expertise",
    items: [
      {
        id: "expertise",
        label: "Core expertise",
        note: "Security and risk specialisations",
        icon: Layers3,
      },
      {
        id: "frameworks",
        label: "Frameworks & technologies",
        note: "Standards, regulations and tools",
        icon: Network,
      },
    ],
  },
  { id: "certificates", label: "Credentials" },
  { id: "insights", label: "Insights" },
];

export function Navigation({
  light,
  toggle,
}: {
  light: boolean;
  toggle: () => void;
}) {
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const [mobile, setMobile] = useState(
    () => matchMedia("(max-width:1190px)").matches,
  );
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState("");
  const [active, setActive] = useState("home");
  const [hover, setHover] = useState("");
  const [compact, setCompact] = useState(false);
  const { scrollYProgress } = useScroll();
  const current = destinations.find(
    (d) => d.id === active || d.items?.some((link) => link.id === active),
  )?.id;
  const marker = group || hover || current;
  function close() {
    setGroup("");
    setHover("");
    setOpen(false);
  }
  useEffect(() => {
    const media = matchMedia("(max-width:1190px)");
    const resize = () => {
      setMobile(media.matches);
      close();
    };
    const sections = Array.from(document.querySelectorAll("main > section"));
    const update = () => {
      setCompact(scrollY > 64);
      const top = sections
        .filter((el) => el.getBoundingClientRect().top <= 125)
        .at(-1);
      setActive(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2
          ? "contact"
          : (top?.id ?? "home"),
      );
    };
    const outside = (event: PointerEvent) => {
      if (!bar.current?.contains(event.target as Node)) close();
    };
    update();
    media.addEventListener("change", resize);
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("pointerdown", outside);
    return () => {
      media.removeEventListener("change", resize);
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  useEffect(() => {
    if (!group && !open) return;
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (group) {
        document.getElementById("toggle-" + group)?.focus();
        setGroup("");
      } else {
        menu.current?.focus();
        close();
      }
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [group, open]);

  const theme = (
    <button
      id="theme"
      title={light ? "Switch to dark mode" : "Switch to light mode"}
      aria-label="Light mode"
      aria-pressed={light}
      onClick={() => {
        toggle();
        close();
      }}
    >
      {light ? <Moon aria-hidden /> : <Sun aria-hidden />}
    </button>
  );
  const talk = (
    <a
      className="talk"
      href="#contact"
      aria-current={active === "contact" ? "location" : undefined}
    >
      Let’s talk <ArrowUpRight aria-hidden />
    </a>
  );
  return (
    <header
      ref={bar}
      className={
        "executive" + (compact ? " compact" : "") + (open ? " expanded" : "")
      }
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          close();
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      {open && <div className="menu-veil" aria-hidden onClick={close} />}
      <div className="masthead">
        {brand}
        {mobile && (
          <>
            {theme}
            <button
              ref={menu}
              id="menu"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              aria-controls="links"
              onClick={() => (open ? close() : setOpen(true))}
            >
              <i />
              <i />
            </button>
          </>
        )}
        <nav
          id="links"
          aria-label="Main"
          className={open ? "open" : ""}
          data-lenis-prevent={mobile ? "" : undefined}
          onPointerLeave={() => setHover("")}
        >
          {destinations.map(({ id, label, items }, index) => {
            const expanded = id === group;
            const content = (
              <>
                {!mobile && marker === id && (
                  <motion.span
                    className="nav-glide"
                    aria-hidden
                    layoutId="navigation-marker"
                    transition={{ type: "spring", stiffness: 420, damping: 35 }}
                  />
                )}
                {mobile && (
                  <span className="nav-index" aria-hidden>
                    0{index + 1}
                  </span>
                )}
                {label}
                {items ? (
                  <ChevronDown aria-hidden />
                ) : mobile ? (
                  <ArrowUpRight aria-hidden />
                ) : null}
              </>
            );
            return (
              <div
                className="nav-item"
                key={id}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHover(id);
                }}
                onBlur={(e) => {
                  if (
                    expanded &&
                    e.relatedTarget &&
                    !e.currentTarget.contains(e.relatedTarget)
                  )
                    setGroup("");
                }}
              >
                {items ? (
                  <>
                    <button
                      className="nav-label"
                      id={"toggle-" + id}
                      aria-expanded={expanded}
                      aria-controls={"panel-" + id}
                      data-current={current === id || undefined}
                      onClick={() => setGroup(expanded ? "" : id)}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                          e.preventDefault();
                          setGroup(id);
                          const last = e.key === "ArrowUp";
                          requestAnimationFrame(() =>
                            document
                              .querySelector<HTMLElement>(
                                "#panel-" +
                                  id +
                                  " a:" +
                                  (last ? "last" : "first") +
                                  "-of-type",
                              )
                              ?.focus(),
                          );
                        }
                      }}
                    >
                      {content}
                    </button>
                    <div
                      id={"panel-" + id}
                      className="nav-panel"
                      hidden={!expanded}
                      onKeyDown={(e) => {
                        if (
                          !["ArrowDown", "ArrowUp", "Home", "End"].includes(
                            e.key,
                          )
                        )
                          return;
                        e.preventDefault();
                        const links = Array.from(
                          e.currentTarget.querySelectorAll("a"),
                        );
                        const i = links.indexOf(
                          document.activeElement as HTMLAnchorElement,
                        );
                        links[
                          e.key === "Home"
                            ? 0
                            : e.key === "End"
                              ? links.length - 1
                              : (i +
                                  (e.key === "ArrowDown" ? 1 : -1) +
                                  links.length) %
                                links.length
                        ].focus();
                      }}
                    >
                      {items.map(
                        ({ id: target, label: name, note, icon: Icon }) => (
                          <a
                            key={target}
                            href={"#" + target}
                            aria-current={
                              active === target ? "location" : undefined
                            }
                          >
                            <Icon aria-hidden />
                            <span>
                              {name}
                              <span>{note}</span>
                            </span>
                            <ArrowUpRight aria-hidden />
                          </a>
                        ),
                      )}
                    </div>
                  </>
                ) : (
                  <a
                    className="nav-label"
                    aria-current={active === id ? "location" : undefined}
                    href={id === "insights" ? "./insights/" : "#" + id}
                  >
                    {content}
                  </a>
                )}
              </div>
            );
          })}
          {mobile && (
            <div className="menu-end">
              {talk}
              <a href={linkedin}>
                LinkedIn <ArrowUpRight aria-hidden />
              </a>
            </div>
          )}
        </nav>
        {!mobile && (
          <div className="nav-actions">
            {theme}
            {talk}
          </div>
        )}
        <motion.div
          aria-hidden
          className="progress"
          style={{ scaleX: scrollYProgress }}
        />
      </div>
    </header>
  );
}
