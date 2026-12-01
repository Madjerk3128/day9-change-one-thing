import React, { useEffect, useRef } from 'react';
import type { FilmScene } from '../types';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
  color: string;
}

interface BurstDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  color: string;
}

interface CinematicBackdropProps {
  scene: FilmScene;
  burstTrigger?: number;
}

export const CinematicBackdrop: React.FC<CinematicBackdropProps> = ({
  scene,
  burstTrigger = 0,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sceneRef = useRef<FilmScene>(scene);
  const burstRef = useRef<BurstDot[]>([]);
  const lastBurstRef = useRef(0);

  useEffect(() => {
    sceneRef.current = scene;
  }, [scene]);

  useEffect(() => {
    if (burstTrigger <= lastBurstRef.current) return;
    lastBurstRef.current = burstTrigger;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const colors = ['#fde68a', '#f9a8d4', '#fb7185', '#ffffff', '#e9d5ff'];
    for (let i = 0; i < 180; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 1.2 + Math.random() * 5.8;
      burstRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        r: 1.5 + Math.random() * 3,
        life: 0,
        maxLife: 90 + Math.random() * 70,
        color: colors[i % colors.length],
      });
    }
  }, [burstTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = prefersReducedMotion ? 35 : 90;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(0.12 + Math.random() * 0.35),
      r: 1 + Math.random() * 2.4,
      alpha: 0.25 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
      color: i % 3 === 0 ? '#fde68a' : i % 3 === 1 ? '#fbcfe8' : '#ffffff',
    }));

    let rafId = 0;
    let tick = 0;

    const render = () => {
      tick += 0.02;
      ctx.clearRect(0, 0, width, height);
      const currentScene = sceneRef.current;
      const isWarmDay =
        currentScene === 'scene3-beginning' || currentScene === 'scene4-montage';

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx + Math.sin(tick + p.phase) * 0.14;
          p.y += p.vy;
          if (p.y < -15) {
            p.y = height + 15;
            p.x = Math.random() * width;
          }
          if (p.x < -15) p.x = width + 15;
          if (p.x > width + 15) p.x = -15;
        }

        const alpha = Math.max(
          0.08,
          (isWarmDay ? 0.32 : 0.75) * (p.alpha + Math.sin(tick * 1.4 + p.phase) * 0.2)
        );
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = isWarmDay ? '#fff7d6' : p.color;
        ctx.shadowColor = isWarmDay ? '#fde68a' : p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = burstRef.current.length - 1; i >= 0; i--) {
        const b = burstRef.current[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.985;
        b.vy *= 0.985;
        b.life += 1;
        const fade = Math.max(0, 1 - b.life / b.maxLife);
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.fillStyle = b.color;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (b.life >= b.maxLife) {
          burstRef.current.splice(i, 1);
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className={`film-backdrop backdrop-${scene}`} aria-hidden="true">
      <div className="backdrop-rays" />
      <div className="backdrop-cloud cloud-a" />
      <div className="backdrop-cloud cloud-b" />
      <canvas ref={canvasRef} className="backdrop-canvas" />
    </div>
  );
};
