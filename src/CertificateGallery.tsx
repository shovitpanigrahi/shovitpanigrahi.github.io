import {
  useState,
  useRef,
  useLayoutEffect,
  useEffect,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Maximize2,
  ZoomIn,
  ZoomOut,
  X,
  List,
  ChevronDown,
} from "lucide-react";
import { cert, type Credential } from "./content";
import "./gallery.css";

const ratio = (item: Credential) =>
  item.id.startsWith("iso-")
    ? 1100 / 778
    : item.id.startsWith("aws-")
      ? 484 / 374
      : 845 / 465;
const image = (item: Credential) => "./assets/certificates/" + item.id + ".png";
const wrap = (n: number) => ((n % cert.length) + cert.length) % cert.length;
const num = (n: number) => String(n).padStart(2, "0");
function Links({ item }: { item: Credential }) {
  const pdf = item.id.startsWith("iso-");
  return (
    <>
      <a
        className="original"
        href={pdf ? image(item).replace(".png", ".pdf") : image(item)}
        target="_blank"
        rel="noopener noreferrer"
      >
        Open {pdf ? "PDF" : "image"}
        <ExternalLink aria-hidden />
      </a>
      {item.verify && (
        <a href={item.verify} target="_blank" rel="noopener noreferrer">
          AWS validation portal
          <ExternalLink aria-hidden />
        </a>
      )}
    </>
  );
}
type Controls = { index: number; step: (n: number) => void };
function Arrows({ index, step }: Controls) {
  return (
    <div className="cert-arrows">
      <button aria-label="Previous certificate" onClick={() => step(-1)}>
        <ArrowLeft />
      </button>
      <output aria-label="Certificate position">
        {num(index + 1)} / {num(cert.length)}
      </output>
      <button aria-label="Next certificate" onClick={() => step(1)}>
        <ArrowRight />
      </button>
    </div>
  );
}

function Viewer({
  index,
  step,
  close,
  source,
}: { close: () => void; source: () => HTMLImageElement | null } & Controls) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLImageElement>(null);
  const pan = useRef<{ x: number; y: number } | null>(null);
  const closing = useRef(false);
  const [zoom, setZoom] = useState(1);
  const calm = useReducedMotion();
  const item = cert[index];
  function expand(reverse = false) {
    const target = picture.current,
      thumb = source();
    if (!target || !thumb || calm) return;
    target.getAnimations().forEach((a) => a.cancel());
    const a = thumb.getBoundingClientRect(),
      b = target.getBoundingClientRect();
    if (!b.width || !a.width) return;
    const dx = a.left + a.width / 2 - b.left - b.width / 2,
      dy = a.top + a.height / 2 - b.top - b.height / 2;
    const frames = [
      {
        transform:
          "translate(" +
          dx +
          "px," +
          dy +
          "px) scale(" +
          a.width / b.width +
          ")",
      },
      { transform: "none" },
    ];
    const animation = target.animate(reverse ? frames.reverse() : frames, {
      duration: reverse ? 260 : 420,
      easing: "cubic-bezier(.22,1,.36,1)",
      fill: "both",
    });
    requestAnimationFrame(() => {
      if (target === picture.current && animation.playState === "running")
        stage.current?.classList.add("sharing");
    });
    animation.onfinish = () => stage.current?.classList.remove("sharing");
    return animation;
  }
  useLayoutEffect(() => {
    const el = dialog.current!;
    el.showModal();
    const anim = expand();
    return () => {
      anim?.cancel();
      el.close();
    };
  }, []);
  useLayoutEffect(() => {
    const el = stage.current!;
    el.classList.remove("sharing");
    el.scrollTo(
      (el.scrollWidth - el.clientWidth) / 2,
      (el.scrollHeight - el.clientHeight) / 2,
    );
  }, [zoom, index]);
  function dismiss() {
    if (closing.current) return;
    closing.current = true;
    setZoom(1);
    if (calm) {
      close();
      return;
    }
    requestAnimationFrame(() => {
      const a = expand(true);
      if (a) a.finished.then(close, close);
      else close();
    });
  }
  function move(n: number) {
    if (!closing.current) {
      setZoom(1);
      step(n);
    }
  }
  return (
    <dialog
      ref={dialog}
      className="cert-viewer"
      aria-labelledby="cert-heading"
      data-lenis-prevent
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onKeyDown={(e) => {
        e.stopPropagation();
        if (
          ["ArrowRight", "ArrowLeft"].includes(e.key) &&
          !(zoom > 1 && e.target === stage.current)
        ) {
          e.preventDefault();
          move(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="viewer-head">
        <h2 id="cert-heading" aria-live="polite">
          {item.documentTitle ?? item.title}
        </h2>
        <button aria-label="Close certificate" onClick={dismiss}>
          <X />
        </button>
      </div>
      <div
        className="viewer-stage"
        role="region"
        aria-label="Certificate image"
        ref={stage}
        tabIndex={0}
        data-zoomed={zoom > 1}
        onPointerDown={(e) => {
          if (zoom === 1 || e.pointerType === "touch") return;
          const el = e.currentTarget;
          el.setPointerCapture(e.pointerId);
          pan.current = {
            x: el.scrollLeft + e.clientX,
            y: el.scrollTop + e.clientY,
          };
        }}
        onPointerMove={(e) => {
          if (pan.current)
            e.currentTarget.scrollTo(
              pan.current.x - e.clientX,
              pan.current.y - e.clientY,
            );
        }}
        onLostPointerCapture={() => (pan.current = null)}
      >
        <div
          style={{ "--ratio": ratio(item), "--zoom": zoom } as CSSProperties}
        >
          <img
            key={item.id}
            ref={picture}
            draggable={false}
            src={image(item)}
            alt={item.title + " — Shovit Panigrahi"}
          />
        </div>
      </div>
      <div className="viewer-tools">
        <Arrows index={index} step={move} />
        <div>
          <button
            aria-label="Zoom out"
            aria-disabled={zoom === 1}
            onClick={() => setZoom(Math.max(1, zoom - 0.5))}
          >
            <ZoomOut />
          </button>
          <button aria-label="Reset zoom" onClick={() => setZoom(1)}>
            {zoom * 100}%
          </button>
          <button
            aria-label="Zoom in"
            aria-disabled={zoom === 3}
            onClick={() => setZoom(Math.min(3, zoom + 0.5))}
          >
            <ZoomIn />
          </button>
        </div>
        <div>
          <Links item={item} />
        </div>
      </div>
      <div className="viewer-note">
        {item.note}
        {item.expires && " Valid until " + item.expires + "."}
      </div>
    </dialog>
  );
}

export function CertificateGallery() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [drag, setDrag] = useState(0);
  const [list, showList] = useState(false);
  const calm = useReducedMotion();
  const item = cert[index];
  const deck = useRef<HTMLDivElement>(null);
  const nearby = useInView(deck, { once: true, margin: "600px 0px" });
  const opener = useRef<HTMLElement | null>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const gesture = useRef<{
    id: number;
    x: number;
    y: number;
    t: number;
    distance: number;
  } | null>(null);
  const skip = useRef(false);
  const source = () =>
    deck.current?.querySelector<HTMLImageElement>('[data-distance="0"] img') ??
    null;
  const step = (n: number) => setIndex((i) => wrap(i + n));
  function openViewer(el: HTMLElement) {
    opener.current = el;
    setOpen(true);
  }
  function onKey(e: KeyboardEvent) {
    if (open || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "Escape" && list) {
      showList(false);
      menu.current?.focus();
    }
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      step(e.key === "ArrowRight" ? 1 : -1);
      if (deck.current?.contains(e.target as HTMLElement))
        requestAnimationFrame(() =>
          source()?.parentElement?.focus({ preventScroll: true }),
        );
    }
  }
  useEffect(() => {
    if (!open && opener.current) {
      const el = opener.current;
      opener.current = null;
      if (deck.current?.contains(el))
        source()?.parentElement?.focus({ preventScroll: true });
      else el.focus({ preventScroll: true });
    }
  }, [open]);
  return (
    <div
      className="gallery"
      role="region"
      aria-label="Professional credentials"
      aria-roledescription="carousel"
      onKeyDown={onKey}
    >
      <div
        className="cert-scene"
        ref={deck}
        data-drag={!!drag}
        onPointerDown={(e) => {
          if (e.button !== 0 || !e.isPrimary) return;
          skip.current = false;
          gesture.current = {
            id: e.pointerId,
            x: e.clientX,
            y: e.clientY,
            t: e.timeStamp,
            distance: 0,
          };
        }}
        onPointerMove={(e) => {
          const el = e.currentTarget,
            g = gesture.current;
          if (!calm && e.pointerType === "mouse")
            el.style.setProperty(
              "--light-x",
              ((e.clientX - el.getBoundingClientRect().left) / el.clientWidth) *
                100 +
                "%",
            );
          if (!g || g.id !== e.pointerId) return;
          const dx = e.clientX - g.x,
            dy = e.clientY - g.y;
          if (!g.distance && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
            gesture.current = null;
            return;
          }
          if (Math.abs(dx) > 7 || g.distance) {
            el.setPointerCapture(e.pointerId);
            skip.current = true;
            g.distance = dx;
            if (!calm)
              setDrag(Math.max(-1, Math.min(1, dx / (el.clientWidth * 0.48))));
          }
        }}
        onPointerUp={(e) => {
          const g = gesture.current;
          if (!g || g.id !== e.pointerId) return;
          const d = Math.abs(g.distance),
            v = d / Math.max(1, e.timeStamp - g.t);
          if (
            d > Math.min(62, e.currentTarget.clientWidth * 0.14) ||
            (d > 18 && v > 0.42)
          )
            step(-Math.sign(g.distance) * (v > 1.25 && d > 160 ? 2 : 1));
          gesture.current = null;
          setDrag(0);
        }}
        onPointerCancel={() => {
          gesture.current = null;
          setDrag(0);
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.removeProperty("--light-x");
          if (!gesture.current?.distance) gesture.current = null;
        }}
      >
        <div className="cert-wall">
          {cert.map((c, i) => {
            const delta = wrap(i - index + 3) - 3,
              dist = Math.abs(delta),
              dir = Math.sign(delta);
            return (
              <button
                key={c.id}
                type="button"
                className="cert-sheet"
                data-distance={dist}
                data-side={dir}
                tabIndex={delta === 0 ? 0 : -1}
                aria-label={(delta === 0 ? "View " : "Select ") + c.title}
                style={
                  {
                    "--dir": dir,
                    "--drag": drag,
                    "--order": dist,
                  } as CSSProperties
                }
                onClick={(e) => {
                  if (skip.current && e.detail) {
                    skip.current = false;
                    return;
                  }
                  if (delta) setIndex(i);
                  else openViewer(e.currentTarget);
                }}
              >
                <img
                  src={image(c)}
                  loading={nearby ? "eager" : "lazy"}
                  decoding="async"
                  alt=""
                  draggable={false}
                />
              </button>
            );
          })}
        </div>
      </div>
      <div className="cert-nav">
        <Arrows index={index} step={step} />
        <div
          className="cert-marks"
          role="group"
          aria-label="Choose a credential"
        >
          {cert.map((c, i) => (
            <button
              key={c.id}
              aria-label={c.short}
              aria-pressed={index === i}
              title={c.title}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <div className="cert-menu">
          <button
            ref={menu}
            aria-expanded={list}
            aria-controls="cert-index"
            onClick={() => showList(!list)}
          >
            <List />
            Credential index
            <ChevronDown />
          </button>
        </div>
      </div>
      <div id="cert-index" hidden={!list}>
        {cert.map((c, i) => (
          <button
            key={c.id}
            aria-pressed={i === index}
            onClick={() => {
              setIndex(i);
              showList(false);
              menu.current?.focus({ preventScroll: true });
            }}
          >
            {num(i + 1)} · {c.title}
          </button>
        ))}
      </div>
      <div className="cert-summary">
        <div aria-live="polite" aria-atomic="true">
          <motion.div
            key={item.id}
            initial={calm ? false : { opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: calm ? 0 : 0.28 }}
          >
            <small>{item.category}</small>
            <h3>{item.title}</h3>
            <div className="cert-meta">
              {item.issuer} <span>·</span> {item.issued}
            </div>
            <p>{item.summary}</p>
          </motion.div>
        </div>
        <div className="cert-actions">
          <button
            className="primary"
            onClick={(e) => openViewer(e.currentTarget)}
          >
            <Maximize2 />
            View certificate
          </button>
          <Links item={item} />
        </div>
      </div>
      {open && (
        <Viewer
          index={index}
          step={step}
          source={source}
          close={() => setOpen(false)}
        />
      )}
    </div>
  );
}
