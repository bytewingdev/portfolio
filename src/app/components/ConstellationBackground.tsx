"use client";
import React, { useEffect, useRef } from "react";

const DENSITY = 0.00006; // ← 例: 10,000px^2 あたり 0.6 個（好みで調整）
const MOBILE_BREAKPOINT = 640; // px

type ConstellationProps = {
  dotCount?: number;
  linkDistance?: number;
  speed?: number;
  dotSize?: number;
  lineWidth?: number;
  mouseAttract?: boolean;
  mouseForce?: number;
  fixed?: boolean;
};

const defaults: Required<Pick<
  ConstellationProps,
  "dotCount"|"linkDistance"|"speed"|"dotSize"|"lineWidth"|"mouseAttract"|"mouseForce"|"fixed"
>> = {
  dotCount: 120,
  linkDistance: 140,
  speed: 0.4,
  dotSize: 2,
  lineWidth: 1,
  mouseAttract: true,
  mouseForce: 0.04,
  fixed: true,
};

export default function ConstellationBackground(props: ConstellationProps) {
  const cfg = { ...defaults, ...props };
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  type P = { x: number; y: number; vx: number; vy: number };
  const particles = useRef<P[]>([]);
  const mouse = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });

  // ★ CSS変数から色を読むためのストア
  const colors = useRef({ bg: "#ffffff", dot: "#000000", line: "rgba(0,0,0,0.28)" });
  const readCSSVars = () => {
    const s = getComputedStyle(document.documentElement);
    colors.current.bg   = s.getPropertyValue("--const-bg").trim()   || colors.current.bg;
    colors.current.dot  = s.getPropertyValue("--const-dot").trim()  || colors.current.dot;
    colors.current.line = s.getPropertyValue("--const-line").trim() || colors.current.line;
  };

  // 透明度だけ距離で調整
  const lineWithAlpha = (base: string, alphaMul: number) => {
    const m = base.match(/rgba?\(([^)]+)\)/);
    if (!m) return base;
    const parts = m[1].split(",").map((v) => parseFloat(v.trim()));
    const [r, g, b] = parts;
    const a = (parts[3] ?? 1) * alphaMul;
    return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, a))})`;
  };

// 粒子の増減ヘルパ
const setParticleCount = (count: number) => {
  const curr = particles.current.length;
  if (curr < count) {
    const { innerWidth:w, innerHeight:h } = window;
    for (let i = 0; i < count - curr; i++) {
      particles.current.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random()*2-1) * cfg.speed,
        vy: (Math.random()*2-1) * cfg.speed,
      });
    }
  } else if (curr > count) {
    particles.current.splice(count);
  }
};

const resize = () => {
  const c = canvasRef.current!;
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  const { innerWidth:w, innerHeight:h } = window;
  c.style.width = `${w}px`; c.style.height = `${h}px`;
  c.width = Math.floor(w * dpr); c.height = Math.floor(h * dpr);
  c.getContext("2d")!.setTransform(dpr,0,0,dpr,0,0);

  // ★ 画面面積から目標粒子数を計算（レスポンシブ）
  const area = w * h;                          // CSS px 基準
  let density = DENSITY;                       // 基本密度
  if (w < MOBILE_BREAKPOINT) density *= 0.6;   // モバイルはさらに軽く
  const target = Math.max(20, Math.round(area * density));
  setParticleCount(target);

  // ★ 線の長さ・点の大きさも軽く調整
  if (w < 480) {
    cfg.linkDistance = 100;
    cfg.dotSize = 1.6;
  } else if (w < 768) {
    cfg.linkDistance = 120;
    cfg.dotSize = 1.8;
  } else {
    cfg.linkDistance = 140;
    cfg.dotSize = 2.0;
  }
};

  const initParticles = () => {
    const { innerWidth: w, innerHeight: h } = window;
    particles.current = Array.from({ length: cfg.dotCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() * 2 - 1) * cfg.speed,
      vy: (Math.random() * 2 - 1) * cfg.speed,
    }));
  };

  const step = () => {
    const c = canvasRef.current!;
    const ctx = c.getContext("2d")!;
    const { innerWidth: w, innerHeight: h } = window;

    // 背景
    ctx.fillStyle = colors.current.bg;
    ctx.fillRect(0, 0, w, h);

    // 粒子移動＆描画
    const m = mouse.current;
    for (const p of particles.current) {
      if (m.active) {
        const dx = m.x - p.x, dy = m.y - p.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < cfg.linkDistance * cfg.linkDistance) {
          const f = cfg.mouseForce / Math.max(20, Math.sqrt(d2));
          if (cfg.mouseAttract) { p.vx += dx * f; p.vy += dy * f; }
          else { p.vx -= dx * f; p.vy -= dy * f; }
        }
      }
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, cfg.dotSize, 0, Math.PI * 2);
      ctx.fillStyle = colors.current.dot;
      ctx.fill();
    }

    // 線
    ctx.lineWidth = cfg.lineWidth;
    const L2 = cfg.linkDistance * cfg.linkDistance;
    const arr = particles.current;
    for (let i = 0; i < arr.length; i++) {
      for (let j = i + 1; j < arr.length; j++) {
        const dx = arr[i].x - arr[j].x;
        const dy = arr[i].y - arr[j].y;
        const d2 = dx * dx + dy * dy;
        if (d2 < L2) {
          const alpha = 1 - Math.sqrt(d2) / cfg.linkDistance;
          ctx.strokeStyle = lineWithAlpha(colors.current.line, alpha);
          ctx.beginPath();
          ctx.moveTo(arr[i].x, arr[i].y);
          ctx.lineTo(arr[j].x, arr[j].y);
          ctx.stroke();
        }
      }
    }

    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    const c = canvasRef.current!;
    resize();
    initParticles();
    readCSSVars(); // ★ 初回にCSS変数を読む

    // .dark の付け外しを監視 → 値更新
    const obs = new MutationObserver(() => readCSSVars());
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const onResize = () => { resize(); initParticles(); };
    const onMouseMove = (e: MouseEvent) => { mouse.current = { x: e.clientX, y: e.clientY, active: true }; };
    const onMouseLeave = () => { mouse.current.active = false; };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      obs.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    cfg.dotCount, cfg.linkDistance, cfg.speed, cfg.dotSize, cfg.lineWidth,
    cfg.mouseAttract, cfg.mouseForce
  ]);

  const style: React.CSSProperties = cfg.fixed
    ? { position: "fixed", inset: 0, zIndex: -1, display: "block" }
    : { width: "100%", height: "100%", display: "block" };

  return (
    <canvas ref={canvasRef} style={style} aria-hidden />
  );
}
