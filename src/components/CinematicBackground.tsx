"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
}

export default function CinematicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 45;
    const colors = [
      "rgba(217, 37, 39, 0.4)",  // Spider-man Red
      "rgba(26, 42, 74, 0.4)",   // Dark Blue
      "rgba(245, 243, 240, 0.3)", // Soft Paper White
    ];

    // Handle resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    // Track mouse
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -Math.random() * 0.5 - 0.1, // floating upwards
        size: Math.random() * 2 + 0.8,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.6 + 0.2,
        decay: Math.random() * 0.002 + 0.001,
      });
    }

    // Animation loop
    const animate = () => {
      // Lerp mouse coordinates
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw deep dark cinematic background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      bgGrad.addColorStop(0, "#0a0e27"); // Deepest spider black-blue
      bgGrad.addColorStop(0.5, "#0d133a"); // Midnight blue
      bgGrad.addColorStop(1, "#050714"); // Dark abyss
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw interactive mouse spotlight glow
      const glowGrad = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        10,
        mouse.x,
        mouse.y,
        canvas.width * 0.45
      );
      glowGrad.addColorStop(0, "rgba(217, 37, 39, 0.08)"); // Soft red spotlight core
      glowGrad.addColorStop(0.3, "rgba(26, 42, 74, 0.15)"); // Night blue fill
      glowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw faint light rays originating from top corners
      ctx.beginPath();
      const rayGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      rayGrad.addColorStop(0, "rgba(245, 243, 240, 0.02)");
      rayGrad.addColorStop(0.4, "rgba(26, 42, 74, 0.04)");
      rayGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rayGrad;
      ctx.moveTo(0, 0);
      ctx.lineTo(canvas.width * 0.35, 0);
      ctx.lineTo(canvas.width, canvas.height);
      ctx.lineTo(0, canvas.height);
      ctx.closePath();
      ctx.fill();

      // Update and draw floating dust particles
      particles.forEach((p) => {
        // Subtle mouse parallax push (particles move opposite of mouse displacement)
        const mouseShiftX = (mouse.x - canvas.width / 2) * -0.015 * (p.size * 0.5);
        const mouseShiftY = (mouse.y - canvas.height / 2) * -0.015 * (p.size * 0.5);

        p.y += p.vy;
        p.x += p.vx;

        // Wrap around borders
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10 || p.x > canvas.width + 10) {
          p.x = Math.random() * canvas.width;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x + mouseShiftX, p.y + mouseShiftY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.size * 3;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1.0;
        ctx.shadowBlur = 0; // reset
      });

      // Draw a subtle animated web silhouette pattern in the corners
      ctx.strokeStyle = "rgba(245, 243, 240, 0.035)";
      ctx.lineWidth = 0.5;
      
      // Web 1 (Top Left)
      ctx.beginPath();
      for (let r = 50; r <= 350; r += 50) {
        ctx.arc(0, 0, r, 0, Math.PI / 2);
      }
      for (let angle = 0; angle <= Math.PI / 2; angle += Math.PI / 12) {
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(angle) * 350, Math.sin(angle) * 350);
      }
      ctx.stroke();

      // Web 2 (Bottom Right)
      ctx.beginPath();
      for (let r = 50; r <= 350; r += 50) {
        ctx.arc(canvas.width, canvas.height, r, Math.PI, (3 * Math.PI) / 2);
      }
      for (let angle = Math.PI; angle <= (3 * Math.PI) / 2; angle += Math.PI / 12) {
        ctx.moveTo(canvas.width, canvas.height);
        ctx.lineTo(
          canvas.width + Math.cos(angle) * 350,
          canvas.height + Math.sin(angle) * 350
        );
      }
      ctx.stroke();

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none -z-20 w-full h-full overflow-hidden">
      <canvas ref={canvasRef} className="block w-full h-full" />
      <div className="noise-overlay" />
    </div>
  );
}
