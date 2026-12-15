import { useEffect, useRef } from "react";
type Particle = {
  ax: number;
  ay: number;
  x?: number;
  y?: number;
  phase: number;
  speed: number;
  px: number;
  py: number;
  r: number;
  degree: number;
};
export function useConstellations(light: boolean, paused: boolean) {
  const refresh = useRef<(theme: boolean, stop: boolean) => void>(() => {});
  useEffect(() => {
    const canvas = document.querySelector<HTMLCanvasElement>("#hero-network")!;
    const ctx = canvas.getContext("2d")!;
    if (!ctx) return;
    const hero = document.querySelector<HTMLElement>("#home")!;
    const reduced = matchMedia(
      "(prefers-reduced-motion:reduce), (max-width:940px), (pointer:coarse)",
    );
    let width: number,
      height: number,
      nodes: Particle[],
      color: string | CanvasGradient,
      frameId: number,
      previous: number | undefined;
    let lightMode = light,
      visible = false,
      stopped = paused;
    let pointer: { x: number; y: number } | null = null;

    function draw(time?: number) {
      const step =
        previous && time ? Math.min(2, (time - previous) / 16.67) : 0;
      const drift = lightMode ? step * 0.7 : step;
      previous = time;
      ctx.clearRect(0, 0, width, height);
      for (const node of nodes) {
        // Keep each particle near its own anchor, even after long sessions.
        node.phase += node.speed * drift;
        node.x = node.ax + 13 * Math.cos(node.phase);
        node.y = node.ay + 13 * Math.sin(node.phase);
        // Offset the displayed position so nodes drift back after the pointer leaves.
        const dx = pointer ? pointer.x - node.x : 0;
        const dy = pointer ? pointer.y - node.y : 0;
        const pull = Math.max(0, 1 - (dx * dx + dy * dy) / 32000) * (0.08 + node.r * 0.065);
        node.px += (node.x + dx * pull - node.px) * step * 0.12;
        node.py += (node.y + dy * pull - node.py) * step * 0.12;
      }
      ctx.strokeStyle = ctx.fillStyle = color;
      ctx.lineWidth = lightMode ? 1.35 : 1.1;
      for (const [a, b] of links) {
        const distance = Math.hypot(a.px - b.px, a.py - b.py);
        const fade = Math.min(1, (168 - distance) / 65);
        if (fade <= 0) continue;
        ctx.globalAlpha = (lightMode ? 0.48 : 0.28) * fade;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.stroke();
      }
      // Soft, steady rings accent the largest nodes without pulsing.
      if (lightMode) {
        ctx.globalAlpha = 0.12;
        ctx.beginPath();
        for (const node of nodes) {
          if (node.r < 2) continue;
          ctx.moveTo(node.px + 7, node.py);
          ctx.arc(node.px, node.py, 7, 0, 2 * Math.PI);
        }
        ctx.fill();
      }
      ctx.globalAlpha = 0.92;
      ctx.beginPath();
      for (const node of nodes) {
        const radius = lightMode ? node.r * 1.32 : node.r;
        ctx.moveTo(node.px + radius, node.py);
        ctx.arc(node.px, node.py, radius, 0, 2 * Math.PI);
      }
      ctx.fill();
      if (time !== undefined) frameId = requestAnimationFrame(draw);
    }

    function sync() {
      cancelAnimationFrame(frameId);
      previous = undefined;
      pointer = null;
      color = lightMode ? "#006d67" : "#89ede0";

      if (lightMode) {
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, color);
        gradient.addColorStop(0.55, "#15658c");
        gradient.addColorStop(1, color);
        color = gradient;
      }
      draw();
      if (visible && !document.hidden && !stopped && !reduced.matches)
        frameId = requestAnimationFrame(draw);
    }
    const links: [Particle, Particle][] = [];
    function distributeNodes() {
      // Sample separated anchors, then connect nearby pairs once per layout.
      const count = Math.min(
        240,
        Math.max(32, Math.round((width * height) / 10200)),
      );
      nodes = [];
      links.length = 0;
      for (
        let attempt = 0;
        nodes.length < count && attempt < count * 60;
        attempt++
      ) {
        const ax = 16 + Math.random() * (width - 32);
        const ay = 16 + Math.random() * (height - 32);
        if (nodes.some((n) => (ax - n.ax) ** 2 + (ay - n.ay) ** 2 < 66 ** 2))
          continue;
        const phase = Math.random() * Math.PI * 2;
        nodes.push({
          ax,
          ay,
          phase,
          speed:
            (0.005 + Math.random() * 0.006) * (Math.random() < 0.5 ? -1 : 1),
          px: ax + 13 * Math.cos(phase),
          py: ay + 13 * Math.sin(phase),
          r: 1.25 + Math.random() * 1.3,
          degree: 0,
        });
      }
      const pairs: { a: Particle; b: Particle; distance: number }[] = [];
      nodes.forEach((a, i) => {
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const distance = Math.hypot(a.ax - b.ax, a.ay - b.ay);
          if (distance < 150) pairs.push({ a, b, distance });
        }
      });
      for (const { a, b } of pairs.sort((p, q) => p.distance - q.distance)) {
        if (a.degree >= 4 || b.degree >= 4) continue;
        links.push([a, b]);
        a.degree++;
        b.degree++;
      }
    }
    function resize() {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      if (
        width === document.body.clientWidth &&
        height === hero.offsetHeight &&
        canvas.width === Math.round(width * ratio)
      )
        return;
      width = document.body.clientWidth;
      height = hero.offsetHeight;
      canvas.style.width = width + "px";
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      distributeNodes();
      sync();
    }
    resize();

    refresh.current = (theme, stop) => {
      lightMode = theme;
      stopped = stop;
      sync();
    };
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    intersection.observe(hero);
    const observer = new ResizeObserver(resize);
    observer.observe(hero);
    const ctrl = new AbortController();
    const { signal } = ctrl;
    window.addEventListener("resize", resize, { signal });
    document.addEventListener("visibilitychange", sync, { signal });
    reduced.addEventListener("change", sync, { signal });
    document.addEventListener(
      "pointermove",
      (event) => {
        if (!visible || reduced.matches || stopped) return;
        const rect = canvas.getBoundingClientRect();
        const y = event.clientY - rect.top;
        pointer =
          y >= 0 && y <= height ? { x: event.clientX - rect.left, y } : null;
      },
      { passive: true, signal },
    );
    document.documentElement.addEventListener(
      "pointerleave",
      () => {
        pointer = null;
      },
      { signal },
    );
    return () => {
      ctrl.abort();
      intersection.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, []);
  useEffect(() => refresh.current(light, paused), [light, paused]);
}
