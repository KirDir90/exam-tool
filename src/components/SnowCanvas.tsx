import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

export function SnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);

    const snowflakes: Snowflake[] = Array.from({ length: 120 }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * -height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: Math.random() * 0.8 + 0.3,
      radius: Math.random() * 3 + 1,
      color: `rgba(255,255,255,${0.5 + Math.random() * 0.3})`,
    }));

    function draw() {
      const c = canvasRef.current!.getContext('2d')!;
      c.clearRect(0, 0, width, height);

      snowflakes.forEach(s => {
        c.beginPath();
        c.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        c.fillStyle = s.color;
        c.fill();
        s.x += s.vx;
        s.y += s.vy;

        if (s.y > height + s.radius) {
          s.y = -s.radius;
          s.x = Math.random() * width;
        }

        if (s.x < -10) {
          s.x = width + s.radius;
        } else if (s.x > width + 10) {
          s.x = -s.radius;
        }

        s.vx = Math.sin(s.y * 0.02) * 0.5;
      });
      animationRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => cancelAnimationFrame(animationRef.current);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        width: '100%',
        height: '100%',
      }}
      aria-hidden="true"
    />
  );
}
