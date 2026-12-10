import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  z: number;
  r: number;
  a: number;
  tw: number;
  phase: number;
  vx: number;
  vy: number;
};

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
};

type Trail = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  len: number;
  hue: number;
};

/**
 * Layered ambient background: star field, connected nodes, energy trails and a
 * drifting grid. Rendered on one canvas with a capped DPR and a single rAF loop.
 */
export default function Background() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let stars: Star[] = [];
    let nodes: Node[] = [];
    let trails: Trail[] = [];
    let raf = 0;
    let visible = true;
    let lastTrail = 0;
    let resizeTimer = 0;

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const rand = (min: number, max: number) => min + Math.random() * (max - min);

    const build = () => {
      const area = w * h;
      const starCount = Math.min(2200, Math.max(260, Math.floor(area / 700)));
      stars = Array.from({ length: starCount }, () => {
        const z = Math.random();
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          z,
          r: rand(0.3, 1.2) * (0.45 + z),
          a: rand(0.2, 0.8) * (0.4 + z * 0.6),
          tw: rand(0.00035, 0.0015),
          phase: rand(0, Math.PI * 2),
          vx: rand(-0.02, 0.02) * (0.3 + z),
          vy: rand(-0.015, 0.015),
        };
      });

      const nodeCount = Math.min(44, Math.max(10, Math.floor(area / 38000)));
      nodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: rand(-0.12, 0.12),
        vy: rand(-0.1, 0.1),
        r: rand(0.8, 1.9),
      }));

      trails = [];
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      if (reduced) drawStatic();
    };

    const drawStars = (t: number) => {
      const ox = (pointer.x - 0.5) * 46;
      const oy = (pointer.y - 0.5) * 46;
      for (const s of stars) {
        const alpha = s.a * (0.55 + 0.45 * Math.sin(t * s.tw + s.phase));
        if (alpha <= 0.01) continue;
        ctx.fillStyle = `rgba(220, 210, 255, ${alpha.toFixed(3)})`;
        const size = s.r < 0.7 ? 1 : s.r;
        ctx.fillRect(s.x + ox * s.z, s.y + oy * s.z, size, size);
      }
    };

    const drawNodes = () => {
      const maxDist = Math.min(170, Math.max(110, w * 0.11));
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist > maxDist) continue;
          const alpha = (1 - dist / maxDist) * 0.18;
          ctx.strokeStyle = `rgba(139, 92, 246, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        ctx.fillStyle = "rgba(196, 181, 253, 0.55)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const spawnTrail = () => {
      if (trails.length > 4) return;
      const fromLeft = Math.random() > 0.35;
      trails.push({
        x: fromLeft ? rand(-80, w * 0.4) : rand(w * 0.6, w + 80),
        y: rand(-40, h * 0.7),
        vx: rand(0.55, 1.3) * (fromLeft ? 1 : -0.7),
        vy: rand(0.25, 0.7),
        life: 0,
        max: rand(160, 260),
        len: rand(70, 170),
        hue: rand(255, 275),
      });
    };

    const drawTrails = () => {
      for (let i = trails.length - 1; i >= 0; i--) {
        const tr = trails[i];
        const fade = Math.sin((tr.life / tr.max) * Math.PI);
        const tailX = tr.x - tr.vx * tr.len;
        const tailY = tr.y - tr.vy * tr.len;
        const grad = ctx.createLinearGradient(tailX, tailY, tr.x, tr.y);
        grad.addColorStop(0, `hsla(${tr.hue}, 90%, 70%, 0)`);
        grad.addColorStop(1, `hsla(${tr.hue}, 95%, 75%, ${0.35 * fade})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(tr.x, tr.y);
        ctx.stroke();

        tr.x += tr.vx;
        tr.y += tr.vy;
        tr.life += 1;
        if (tr.life >= tr.max || tr.x < -250 || tr.x > w + 250 || tr.y > h + 250) {
          trails.splice(i, 1);
        }
      }
    };

    const step = () => {
      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < -4) s.x = w + 4;
        if (s.x > w + 4) s.x = -4;
        if (s.y < -4) s.y = h + 4;
        if (s.y > h + 4) s.y = -4;
      }
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, w, h);
      drawStars(0);
      drawNodes();
    };

    const start = performance.now();
    const frame = (now: number) => {
      if (!visible) return;
      const t = now - start;
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      ctx.clearRect(0, 0, w, h);
      step();
      drawStars(t);
      drawNodes();
      if (now - lastTrail > 2400 && Math.random() > 0.4) {
        lastTrail = now;
        spawnTrail();
      }
      drawTrails();
      raf = requestAnimationFrame(frame);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = e.clientX / w;
      pointer.ty = e.clientY / h;
    };

    const onVisibility = () => {
      visible = document.visibilityState === "visible";
      if (visible && !reduced) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(frame);
      }
    };

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 160);
    };

    resize();
    if (!reduced) {
      raf = requestAnimationFrame(frame);
      if (fine) window.addEventListener("pointermove", onPointerMove, { passive: true });
    }
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="bg" aria-hidden="true">
      <canvas ref={canvasRef} className="bg-canvas" />
      <div className="bg-grid" />
      <div className="bg-glow bg-glow-a" />
      <div className="bg-glow bg-glow-b" />
      <div className="bg-vignette" />
    </div>
  );
}
