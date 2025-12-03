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
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.3 + 0.05; // Lower opacity for subtlety
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;

        // 20% chance to be a food emoji, otherwise a dot
        if (Math.random() < 0.2) {
          this.emoji =
            FOOD_EMOJIS[Math.floor(Math.random() * FOOD_EMOJIS.length)];
          this.size = Math.random() * 14 + 10; // Size for emojis
        } else {
          this.size = Math.random() * 2 + 0.5; // Size for dots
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

      draw() {
        if (!ctx) return;

        ctx.save();
        ctx.globalAlpha = this.opacity;

        if (this.emoji) {
          ctx.translate(this.x, this.y);
          ctx.rotate(this.rotation);
          ctx.font = `${this.size}px Arial`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          // Use grayscale filter for minimal look if desired, or just keep opacity low
          ctx.fillText(this.emoji, 0, 0);
        } else {
          ctx.fillStyle =
            theme === "dark" ? `rgba(255, 255, 255, 1)` : `rgba(0, 0, 0, 1)`;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    }

    const init = () => {
      particles = [];
      const numberOfParticles = Math.floor(
        (canvas.width * canvas.height) / 10000, // Slightly less dense
      );
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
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
