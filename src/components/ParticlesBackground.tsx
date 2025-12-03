"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

export function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    const FOOD_EMOJIS = [
      "🍕",
      "🍔",
      "🌮",
      "🍣",
      "🍜",
      "🍩",
      "🥑",
      "🍟",
      "🥓",
      "🥐",
      "🥨",
      "🧀",
      "🥗",
      "🥩",
    ];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      emoji?: string;
      rotation: number;
      rotationSpeed: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.speedX = Math.random() * 0.8 - 0.4; // Increased speed range
        this.speedY = Math.random() * 0.8 - 0.4;
        this.opacity = Math.random() * 0.3 + 0.05;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 0.03; // Slightly faster rotation

        // 15% chance to be a food emoji (reduced slightly for performance)
        if (Math.random() < 0.15) {
          this.emoji =
            FOOD_EMOJIS[Math.floor(Math.random() * FOOD_EMOJIS.length)];
          this.size = Math.random() * 14 + 10;
        } else {
          this.size = Math.random() * 2 + 0.5;
        }
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        if (this.x > canvas!.width + 20) this.x = -20;
        if (this.x < -20) this.x = canvas!.width + 20;
        if (this.y > canvas!.height + 20) this.y = -20;
        if (this.y < -20) this.y = canvas!.height + 20;
      }
    }

    const init = () => {
      particles = [];
      const numberOfParticles = Math.floor(
        (canvas.width * canvas.height) / 12000, // Adjusted density
      );
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Separate drawing for performance optimization
      // Draw dots first (batch)
      ctx.fillStyle =
        theme === "dark" ? "rgba(255, 255, 255, 1)" : "rgba(0, 0, 0, 1)";

      particles.forEach((particle) => {
        particle.update();
        if (!particle.emoji) {
          ctx.globalAlpha = particle.opacity;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Draw emojis second (individually as they need rotation)
      particles.forEach((particle) => {
        if (particle.emoji) {
          ctx.save();
          ctx.globalAlpha = particle.opacity;
          ctx.translate(particle.x, particle.y);
          ctx.rotate(particle.rotation);
          ctx.font = `${particle.size}px Arial`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(particle.emoji, 0, 0);
          ctx.restore();
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", () => {
      resizeCanvas();
      init();
    });

    resizeCanvas();
    init();
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 pointer-events-none opacity-60"
    />
  );
}
