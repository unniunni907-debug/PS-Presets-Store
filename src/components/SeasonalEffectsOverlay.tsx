import React, { useEffect, useRef } from 'react';
import {
  type ActiveSeasonalCampaign,
  type SeasonalEffectTheme,
} from '../../lib/seasonalConfig';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rotation: number;
  vRot: number;
  swayPhase: number;
  swayAmp: number;
  color: string;
  strokeColor?: string;
  kind: 'circle' | 'flake' | 'petal' | 'diamond' | 'ribbon' | 'sparkle' | 'cloud';
}

interface SeasonalEffectsOverlayProps {
  activeCampaign: ActiveSeasonalCampaign | null;
  effectsEnabled: boolean;
  reducedMotion: boolean;
}

function createParticle(
  theme: SeasonalEffectTheme,
  width: number,
  height: number,
  randomY = true
): Particle {
  const yStart = randomY ? Math.random() * height : -18;
  const xStart = Math.random() * width;

  switch (theme) {
    case 'christmas-snow': {
      const isFlake = Math.random() > 0.72;
      return {
        x: xStart,
        y: yStart,
        vx: (Math.random() - 0.5) * 14,
        vy: 18 + Math.random() * 24,
        size: isFlake ? 5 + Math.random() * 3.5 : 2.5 + Math.random() * 3,
        alpha: 0.55 + Math.random() * 0.35,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.6,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 12 + Math.random() * 14,
        color: '#FFFFFF',
        strokeColor: 'rgba(59, 130, 246, 0.35)',
        kind: isFlake ? 'flake' : 'circle',
      };
    }

    case 'new-year-sparkles': {
      const colors = ['#2563EB', '#10B981', '#F59E0B', '#FB7185'];
      return {
        x: xStart,
        y: randomY ? Math.random() * height : height + 16,
        vx: (Math.random() - 0.5) * 18,
        vy: -(16 + Math.random() * 24),
        size: 4 + Math.random() * 4.5,
        alpha: 0.38 + Math.random() * 0.35,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 1.4,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 10 + Math.random() * 12,
        color: colors[Math.floor(Math.random() * colors.length)],
        kind: Math.random() > 0.35 ? 'sparkle' : 'diamond',
      };
    }

    case 'onam-pookkalam': {
      const colors = ['#F59E0B', '#FACC15', '#10B981', '#FB7185', '#FEF08A'];
      return {
        x: xStart,
        y: yStart,
        vx: (Math.random() - 0.35) * 16,
        vy: 15 + Math.random() * 18,
        size: 5 + Math.random() * 4.5,
        alpha: 0.36 + Math.random() * 0.32,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 1.2,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 18 + Math.random() * 16,
        color: colors[Math.floor(Math.random() * colors.length)],
        strokeColor: 'rgba(180, 83, 9, 0.18)',
        kind: 'petal',
      };
    }

    case 'holi-powder': {
      const colors = [
        'rgba(236, 72, 153, 0.34)',
        'rgba(59, 130, 246, 0.3)',
        'rgba(16, 185, 129, 0.3)',
        'rgba(245, 158, 11, 0.32)',
        'rgba(168, 85, 247, 0.28)',
      ];
      const isCloud = Math.random() > 0.55;
      return {
        x: xStart,
        y: yStart,
        vx: (Math.random() - 0.5) * 14,
        vy: 8 + Math.random() * 14,
        size: isCloud ? 16 + Math.random() * 18 : 3.5 + Math.random() * 3.5,
        alpha: isCloud ? 0.45 : 0.5,
        rotation: Math.random() * Math.PI * 2,
        vRot: 0,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 14 + Math.random() * 16,
        color: colors[Math.floor(Math.random() * colors.length)],
        kind: isCloud ? 'cloud' : 'circle',
      };
    }

    case 'diwali-sparkles': {
      const colors = ['#F59E0B', '#FB923C', '#FBBF24', '#FDE68A'];
      return {
        x: xStart,
        y: randomY ? Math.random() * height : height + 16,
        vx: (Math.random() - 0.5) * 12,
        vy: -(14 + Math.random() * 20),
        size: 3.5 + Math.random() * 4.5,
        alpha: 0.42 + Math.random() * 0.36,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.8,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 10 + Math.random() * 14,
        color: colors[Math.floor(Math.random() * colors.length)],
        strokeColor: 'rgba(245, 158, 11, 0.22)',
        kind: Math.random() > 0.4 ? 'sparkle' : 'circle',
      };
    }

    case 'bahrain-national-day': {
      const isWhite = Math.random() > 0.62;
      return {
        x: xStart,
        y: yStart,
        vx: (Math.random() - 0.5) * 15,
        vy: 16 + Math.random() * 20,
        size: 5 + Math.random() * 4,
        alpha: 0.38 + Math.random() * 0.3,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 1.4,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 12 + Math.random() * 14,
        color: isWhite ? '#FFFFFF' : '#CE1126',
        strokeColor: isWhite ? 'rgba(206, 17, 38, 0.38)' : 'rgba(255, 255, 255, 0.6)',
        kind: Math.random() > 0.4 ? 'diamond' : 'ribbon',
      };
    }

    case 'india-independence-day': {
      const palette = ['#FF9933', '#FFFFFF', '#138808'];
      const chosen = palette[Math.floor(Math.random() * palette.length)];
      return {
        x: xStart,
        y: yStart,
        vx: (Math.random() - 0.5) * 15,
        vy: 16 + Math.random() * 20,
        size: 5.5 + Math.random() * 4,
        alpha: 0.38 + Math.random() * 0.3,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 1.4,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 14 + Math.random() * 14,
        color: chosen,
        strokeColor: chosen === '#FFFFFF' ? 'rgba(30, 64, 175, 0.32)' : undefined,
        kind: Math.random() > 0.35 ? 'ribbon' : 'petal',
      };
    }
  }
}

function drawParticle(ctx: CanvasRenderingContext2D, p: Particle) {
  ctx.save();
  ctx.globalAlpha = p.alpha;
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);

  if (p.kind === 'cloud') {
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size);
    grad.addColorStop(0, p.color);
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  ctx.fillStyle = p.color;
  if (p.strokeColor) {
    ctx.strokeStyle = p.strokeColor;
    ctx.lineWidth = 1;
  }

  switch (p.kind) {
    case 'circle': {
      ctx.beginPath();
      ctx.arc(0, 0, p.size, 0, Math.PI * 2);
      ctx.fill();
      if (p.strokeColor) ctx.stroke();
      break;
    }

    case 'flake': {
      ctx.strokeStyle = p.strokeColor || 'rgba(147, 197, 253, 0.75)';
      ctx.lineWidth = 1.25;
      for (let i = 0; i < 3; i += 1) {
        const angle = (i * Math.PI) / 3;
        const dx = Math.cos(angle) * p.size;
        const dy = Math.sin(angle) * p.size;
        ctx.beginPath();
        ctx.moveTo(-dx, -dy);
        ctx.lineTo(dx, dy);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 1.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'petal': {
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      if (p.strokeColor) ctx.stroke();
      break;
    }

    case 'diamond': {
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.lineTo(p.size * 0.65, 0);
      ctx.lineTo(0, p.size);
      ctx.lineTo(-p.size * 0.65, 0);
      ctx.closePath();
      ctx.fill();
      if (p.strokeColor) ctx.stroke();
      break;
    }

    case 'ribbon': {
      ctx.beginPath();
      ctx.roundRect(-p.size * 0.85, -p.size * 0.3, p.size * 1.7, p.size * 0.6, 2);
      ctx.fill();
      if (p.strokeColor) ctx.stroke();
      break;
    }

    case 'sparkle': {
      const s = p.size;
      const inner = s * 0.28;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(inner, -inner);
      ctx.lineTo(s, 0);
      ctx.lineTo(inner, inner);
      ctx.lineTo(0, s);
      ctx.lineTo(-inner, inner);
      ctx.lineTo(-s, 0);
      ctx.lineTo(-inner, -inner);
      ctx.closePath();
      ctx.fill();
      if (p.strokeColor) ctx.stroke();
      break;
    }
  }

  ctx.restore();
}

export const SeasonalEffectsOverlay: React.FC<SeasonalEffectsOverlayProps> = ({
  activeCampaign,
  effectsEnabled,
  reducedMotion,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const shouldAnimate = Boolean(activeCampaign && effectsEnabled && !reducedMotion);

  useEffect(() => {
    if (!shouldAnimate || !activeCampaign) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const theme = activeCampaign.campaign.theme;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const maxParticles = width < 640 ? 14 : 26;
    const particles: Particle[] = Array.from({ length: maxParticles }, () =>
      createParticle(theme, width, height, true)
    );

    let rafId = 0;
    let lastTime = performance.now();
    let paused = document.hidden;

    const renderFrame = (now: number) => {
      if (paused) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const isRising = theme === 'diwali-sparkles' || theme === 'new-year-sparkles';

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.swayPhase += dt * 1.4;
        const swayOffset = Math.sin(p.swayPhase) * p.swayAmp * dt;

        p.x += p.vx * dt + swayOffset;
        p.y += p.vy * dt;
        p.rotation += p.vRot * dt;

        if (!isRising && p.y > height + 24) {
          particles[i] = createParticle(theme, width, height, false);
        } else if (isRising && p.y < -24) {
          particles[i] = createParticle(theme, width, height, false);
        }

        if (p.x < -30) p.x = width + 20;
        if (p.x > width + 30) p.x = -20;

        drawParticle(ctx, p);
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    const handleVisibilityChange = () => {
      paused = document.hidden;
      if (paused) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (!paused) {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      ctx.clearRect(0, 0, width, height);
    };
  }, [shouldAnimate, activeCampaign]);

  if (!activeCampaign || !shouldAnimate) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
};
