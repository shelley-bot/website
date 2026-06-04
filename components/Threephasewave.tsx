"use client";

import { useEffect, useRef } from "react";

const CANVAS_W  = 520;
const CANVAS_H  = 220;
const AMPLITUDE = 62;
const PERIOD    = 260;   // px per full cycle
const SPEED     = 0.8;   // px per frame

// 3 phases: solid, dashed, dotted — all black, shifted by 120°
const PHASES = [
  { shift: 0,        lineWidth: 2,   dash: [],        alpha: 0.85 },
  { shift: 1 / 3,    lineWidth: 1.2, dash: [6, 4],    alpha: 0.6  },
  { shift: 2 / 3,    lineWidth: 1,   dash: [2, 4],    alpha: 0.5  },
];

export default function ThreePhaseWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef  = useRef<number>(0);
  const scrollRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width  = CANVAS_W * dpr;
    canvas.height = CANVAS_H * dpr;
    canvas.style.width  = `${CANVAS_W}px`;
    canvas.style.height = `${CANVAS_H}px`;
    ctx.scale(dpr, dpr);

    const centerY = CANVAS_H * 0.48;
    const rulerY  = CANVAS_H - 28;

    const draw = () => {
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      scrollRef.current += SPEED;
      const t = scrollRef.current;

      // ── Center axis (dashed) ──────────────────────────────────────────
      ctx.save();
      ctx.strokeStyle = "rgba(0,0,0,0.25)";
      ctx.lineWidth   = 0.8;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(CANVAS_W, centerY);
      ctx.stroke();
      ctx.restore();

      // ── Sine waves ───────────────────────────────────────────────────
      PHASES.forEach((phase) => {
        ctx.save();
        ctx.strokeStyle = `rgba(0,0,0,${phase.alpha})`;
        ctx.lineWidth   = phase.lineWidth;
        ctx.setLineDash(phase.dash);
        ctx.lineJoin    = "round";
        ctx.lineCap     = "round";

        ctx.beginPath();
        for (let x = 0; x <= CANVAS_W; x++) {
          const angle = ((x + t) / PERIOD) * Math.PI * 2 + phase.shift * Math.PI * 2;
          const y = centerY - Math.sin(angle) * AMPLITUDE;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      });

      // ── Moving dot on solid wave (phase 0) ───────────────────────────
      const dotX = CANVAS_W * 0.58;
      const dotAngle = ((dotX + t) / PERIOD) * Math.PI * 2;
      const dotY = centerY - Math.sin(dotAngle) * AMPLITUDE;

      ctx.save();
      ctx.fillStyle = "rgba(0,0,0,0.75)";
      ctx.beginPath();
      ctx.arc(dotX, dotY, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // vertical line at dot
      ctx.save();
      ctx.strokeStyle = "rgba(0,0,0,0.2)";
      ctx.lineWidth   = 0.8;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(dotX, 0);
      ctx.lineTo(dotX, rulerY - 4);
      ctx.stroke();
      ctx.restore();

      // ── Ruler ────────────────────────────────────────────────────────
      ctx.save();
      ctx.strokeStyle = "rgba(0,0,0,0.55)";
      ctx.lineWidth   = 1;
      ctx.setLineDash([]);

      // baseline
      ctx.beginPath();
      ctx.moveTo(0, rulerY);
      ctx.lineTo(CANVAS_W, rulerY);
      ctx.stroke();

      // ticks
      const tickSmall = 4;
      const tickMed   = 7;
      const tickLarge = 11;
      const tickSpacing = 8;

      for (let x = 0; x <= CANVAS_W; x += tickSpacing) {
        const mod = Math.round(x / tickSpacing) % 10;
        const h   = mod === 0 ? tickLarge : mod === 5 ? tickMed : tickSmall;
        ctx.beginPath();
        ctx.moveTo(x, rulerY);
        ctx.lineTo(x, rulerY + h);
        ctx.stroke();
      }
      ctx.restore();

      frameRef.current = requestAnimationFrame(draw);
    };

    frameRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  return (
    <div className="relative select-none">
      <canvas ref={canvasRef} className="block" />
    </div>
  );
}