import {useEffect, useRef} from 'react';

interface StreamColumn {
  x: number;
  y: number;
  speed: number;
  fontSize: number;
  trailLength: number;
  depth: number;
  tickOffset: number;
  glyphs: string[];
}

const BINARY_CHARS = ['0', '1'];

function randomBinary(): string {
  return BINARY_CHARS[Math.random() < 0.5 ? 0 : 1];
}

export function BinaryRainBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let columns: StreamColumn[] = [];
    let rafId = 0;
    let lastTime = 0;
    let frameCount = 0;

    const createColumns = () => {
      const colSpacing = width < 640 ? 28 : 24;
      const count = Math.ceil(width / colSpacing);
      columns = Array.from({length: count}, (_, i) => {
        const depth = Math.random(); // 0 = far/subtle, 1 = close/bright
        const fontSize = depth > 0.72 ? 15 : depth > 0.35 ? 13 : 11;
        const trailLength = Math.floor(12 + depth * 22);
        return {
          x: i * colSpacing + (Math.random() - 0.5) * 6,
          y: Math.random() * (height + 400) - 200,
          speed: 38 + depth * 115 + Math.random() * 22,
          fontSize,
          trailLength,
          depth,
          tickOffset: Math.floor(Math.random() * 40),
          glyphs: Array.from({length: trailLength}, randomBinary),
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createColumns();
    };

    const drawFrame = (dtSeconds: number) => {
      ctx.clearRect(0, 0, width, height);
      frameCount += 1;

      // Keep typography crisp in JetBrains Mono
      ctx.textBaseline = 'top';

      for (let i = 0; i < columns.length; i += 1) {
        const col = columns[i];
        const lineHeight = col.fontSize * 1.42;

        if (!prefersReducedMotion) {
          col.y += col.speed * dtSeconds;

          // Subtle bit flipping inside active streams for authentic coding feel
          if ((frameCount + col.tickOffset) % 7 === 0) {
            const flipIdx = Math.floor(Math.random() * col.glyphs.length);
            col.glyphs[flipIdx] = randomBinary();
          }

          if (col.y - col.trailLength * lineHeight > height + 40) {
            col.y = -Math.random() * 180 - 20;
            col.speed = 38 + col.depth * 115 + Math.random() * 22;
          }
        }

        ctx.font = `${col.depth > 0.72 ? '500' : '400'} ${col.fontSize}px "JetBrains Mono", ui-monospace, monospace`;

        for (let g = 0; g < col.trailLength; g += 1) {
          const gy = col.y - g * lineHeight;
          if (gy < -lineHeight || gy > height + lineHeight) continue;

          const ratio = 1 - g / col.trailLength;
          const depthScale = 0.22 + col.depth * 0.55;

          if (g === 0) {
            // Bright mint-ivory head character with subtle halo
            const alpha = Math.min(0.62, 0.34 + col.depth * 0.3);
            ctx.fillStyle = `rgba(218, 255, 244, ${alpha.toFixed(3)})`;
          } else if (g === 1) {
            const alpha = (0.36 + col.depth * 0.22).toFixed(3);
            ctx.fillStyle = `rgba(121, 220, 193, ${alpha})`;
          } else {
            const alpha = (ratio * ratio * 0.36 * depthScale).toFixed(3);
            ctx.fillStyle = `rgba(121, 220, 193, ${alpha})`;
          }

          ctx.fillText(col.glyphs[g], col.x, gy);
        }
      }
    };

    const loop = (now: number) => {
      if (!lastTime) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      drawFrame(dt);
      rafId = window.requestAnimationFrame(loop);
    };

    resize();
    drawFrame(0);

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize, {passive: true});
    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full opacity-90" />
      {/* Atmospheric vignette to keep center reading contrast razor-sharp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 68% at 50% 42%, rgba(8,10,9,0.52) 0%, rgba(8,10,9,0.78) 68%, rgba(8,10,9,0.92) 100%)',
        }}
      />
    </div>
  );
}
