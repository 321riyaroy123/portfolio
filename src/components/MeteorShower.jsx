import { useEffect, useRef } from "react";
import "./MeteorShower.css";

// Colors pulled straight from the design tokens so this stays in sync
// if the palette ever changes.
const COLORS = ["#ff2942", "#3b5bff", "#ffb020"];

function createMeteor(width, height) {
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];
  return {
    // start scattered across the top + right edge, travel down-left
    x: Math.random() * width * 1.3 - width * 0.15,
    y: -50 - Math.random() * height * 0.5,
    length: 90 + Math.random() * 110,
    speed: 2.4 + Math.random() * 2.6,
    angle: (128 * Math.PI) / 180, // down-left diagonal
    color,
    opacity: 0.35 + Math.random() * 0.35,
    width: 1.2 + Math.random() * 1.3,
    delay: Math.random() * 400, // frames of delay before it appears
  };
}

export default function MeteorShower() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width, height, dpr;
    let meteors = [];
    let frame = 0;
    let animationId;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // fewer meteors on small screens, keep it subtle everywhere
      const count = Math.max(4, Math.min(9, Math.floor(width / 220)));
      meteors = Array.from({ length: count }, () => createMeteor(width, height));
    }

    function tick() {
      frame++;
      ctx.clearRect(0, 0, width, height);

      for (const m of meteors) {
        if (frame < m.delay) continue;

        const dx = Math.cos(m.angle) * m.speed;
        const dy = Math.sin(m.angle) * m.speed;
        m.x += dx;
        m.y += dy;

        const tailX = m.x - Math.cos(m.angle) * m.length;
        const tailY = m.y - Math.sin(m.angle) * m.length;

        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, hexToRgba(m.color, m.opacity));
        grad.addColorStop(1, hexToRgba(m.color, 0));

        ctx.strokeStyle = grad;
        ctx.lineWidth = m.width;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // small bright head
        ctx.fillStyle = hexToRgba(m.color, m.opacity * 1.4);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.width * 0.9, 0, Math.PI * 2);
        ctx.fill();

        // reset once it drifts off-screen bottom-left
        if (m.x < -m.length || m.y > height + m.length) {
          Object.assign(m, createMeteor(width, height));
          m.delay = frame + Math.random() * 300;
        }
      }

      animationId = requestAnimationFrame(tick);
    }

    function hexToRgba(hex, alpha) {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    resize();
    tick();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="meteor-shower" aria-hidden="true" />;
}
