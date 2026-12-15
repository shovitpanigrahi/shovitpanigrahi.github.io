import { useLayoutEffect, useRef } from "react";

// Fibonacci sphere. Compute neighbours once, then rotate the fixed mesh.
const points = Array.from({ length: 162 }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / 162,
    r = Math.sqrt(1 - y * y),
    a = i * 2.399963;
  return { x: r * Math.sin(a), y, z: r * Math.cos(a) };
});
const edges = points.flatMap((a, i) =>
  points.flatMap((b, j) =>
    j > i && a.x * b.x + a.y * b.y + a.z * b.z > 0.934 ? [[i, j]] : [],
  ),
);

export default function Globe({
  light,
  paused,
}: {
  light: boolean;
  paused: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const view = useRef({ time: 0, turn: 0, tilt: 0 });
  useLayoutEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext("2d");
    if (!ctx) return;
    const state = view.current,
      screen = points.map((p) => ({ ...p }));
    const mint = light ? "#006953" : "#5affbe",
      blue = light ? "#134fb0" : "#43dcff";
    let frame = 0,
      last = 0,
      visible = true,
      drag: number | undefined,
      previous = 0,
      tilt = 0;
    const dot = (x: number, y: number, r: number, color: string, alpha = 1) => {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };
    const draw = () => {
      ctx.clearRect(-200, -200, 400, 400);
      const t = state.time;
      // Draw the far half behind the opaque sphere, then the near half.
      const orbit = (near: boolean) => {
        for (const side of [-1, 1]) {
          const color = side === 1 ? mint : blue;
          ctx.save();
          ctx.rotate(side * 0.46);
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.05;
          ctx.globalAlpha = near ? 0.77 : 0.4;
          ctx.beginPath();
          ctx.ellipse(
            0,
            0,
            195,
            54,
            0,
            near ? 0 : Math.PI,
            near ? Math.PI : 2 * Math.PI,
          );
          ctx.stroke();
          const a = t * side * 0.69 + (side === 1 ? 0.55 : 2.6);
          for (let i = 0; i < 16; i++) {
            const angle = a - side * i * 0.018;
            if (Math.sin(angle) > 0 !== near) continue;
            const x = 195 * Math.cos(angle),
              y = 54 * Math.sin(angle);
            if (i === 0) dot(x, y, 8, color, 0.19);
            dot(x, y, i === 0 ? 3.5 : 1.6, color, 1 - i / 16);
          }
          ctx.restore();
        }
      };
      orbit(false);
      ctx.globalAlpha = 1;
      const fill = ctx.createRadialGradient(-53, -68, 3, 0, 0, 157);
      fill.addColorStop(0, light ? "#f4fffd" : "#105754");
      fill.addColorStop(0.78, light ? "#c8f0ef" : "#062930");
      fill.addColorStop(1, light ? "#9cd5e0" : "#061926");
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(0, 0, 155, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = mint;
      ctx.globalAlpha = 0.62;
      ctx.lineWidth = 1;
      ctx.stroke();
      const a = t * 0.16 + state.turn,
        c = Math.cos(a),
        s = Math.sin(a),
        u = Math.cos(state.tilt),
        v = Math.sin(state.tilt);
      ctx.save();
      ctx.rotate(-0.27);
      points.forEach((p, i) => {
        const z = p.z * c - p.x * s,
          q = screen[i];
        q.x = 155 * (p.x * c + p.z * s);
        q.y = 155 * (p.y * u - z * v);
        q.z = z * u + p.y * v;
      });
      ctx.strokeStyle = mint;
      ctx.lineWidth = 0.94;
      for (let band = 0; band < 3; band++) {
        ctx.beginPath();
        for (const [i, j] of edges) {
          const p = screen[i],
            q = screen[j];
          if (
            Math.min(p.z, q.z) < -0.09 ||
            Math.floor((p.z + q.z + 0.18) * 1.37) !== band
          )
            continue;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
        }
        ctx.globalAlpha = 0.18 + band * 0.13;
        ctx.stroke();
      }
      screen.forEach((p, i) => {
        if (p.z <= 0) return;
        const hot = i % 13 === 0,
          color = hot && i % 2 ? blue : mint;
        if (hot) dot(p.x, p.y, 7 + 2 * Math.sin(t * 2 + i), color, 0.17);
        dot(p.x, p.y, hot ? 3.5 : 1 + p.z, color, 0.45 + 0.55 * p.z);
      });
      ctx.restore();
      orbit(true);
      ctx.globalAlpha = 1;
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 32) return;
      if (last && drag === undefined)
        state.time += Math.min(now - last, 67) / 1000;
      last = now;
      state.tilt += (tilt - state.tilt) * 0.13;
      draw();
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (!paused && visible && !document.hidden)
        frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      el.width = Math.round(el.clientWidth * dpr);
      el.height = Math.round(el.clientHeight * dpr);
      const scale = Math.min(el.width, el.height) / 400;
      ctx.setTransform(scale, 0, 0, scale, el.width / 2, el.height / 2);
      draw();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const ro = new ResizeObserver(resize);
    resize();
    ro.observe(el);
    io.observe(el);
    sync();
    document.addEventListener("visibilitychange", sync);
    el.onpointerdown = (e) => {
      if (paused || !e.isPrimary) return;
      drag = e.pointerId;
      previous = e.clientX;
      el.setPointerCapture(drag);
    };
    el.onpointermove = (e) => {
      if (paused) return;
      if (e.pointerId === drag) {
        state.turn += ((e.clientX - previous) * 4) / el.clientWidth;
        previous = e.clientX;
      }
      if (e.pointerType === "mouse")
        tilt = (0.5 - e.offsetY / el.clientHeight) * 0.57;
    };
    el.onpointerleave = () => {
      tilt = 0;
    };
    el.onlostpointercapture = () => {
      drag = undefined;
    };
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      el.onpointerdown =
        el.onpointermove =
        el.onpointerleave =
        el.onlostpointercapture =
          null;
    };
  }, [light, paused]);
  return <canvas ref={canvas} />;
}
