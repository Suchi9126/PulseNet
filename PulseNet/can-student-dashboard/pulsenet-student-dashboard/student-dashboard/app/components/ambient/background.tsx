"use client";

import React, { useEffect, useRef } from "react";

/**
 * Background gradient with layered deep colors
 * Creates a base for the ambient UI
 */
export function BackgroundGradient() {
  return (
    <div className="fixed inset-0 -z-40">
      {/* Primary gradient layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950" />

      {/* Secondary gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/30 via-transparent to-indigo-900/20" />

      {/* Tertiary ambient glow */}
      <div className="absolute inset-0 bg-radial-gradient-custom opacity-40" />
    </div>
  );
}

/**
 * Blurred blob elements for depth
 * Creates soft, floating shapes in the background
 */
export function AmbientBlobs() {
  return (
    <div className="fixed inset-0 -z-30 overflow-hidden">
      {/* Top-left blob */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob" />

      {/* Top-right blob */}
      <div className="absolute -top-20 -right-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-2000" />

      {/* Bottom-left blob */}
      <div className="absolute -bottom-40 -left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-4000" />

      {/* Bottom-right blob */}
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-indigo-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob animation-delay-3000" />
    </div>
  );
}

/**
 * Floating particles for ambient life
 * Adds subtle movement throughout the background
 */
export function FloatingParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Particle configuration
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      opacity: number;
      color: string;
    }> = [];

    const particleCount = 15;
    const colors = ["rgba(99, 102, 241, 0.3)", "rgba(139, 92, 246, 0.2)", "rgba(59, 130, 246, 0.25)"];

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Animation loop
    let animationId: number;
    const animate = () => {
      // Clear canvas with slight trail effect
      ctx.fillStyle = "rgba(15, 23, 42, 0.02)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Wrap around edges
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.y > canvas.height) particle.y = 0;
        if (particle.y < 0) particle.y = canvas.height;

        // Draw particle with glow
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fill();

        // Draw glow
        ctx.strokeStyle = particle.color;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius * 3, 0, Math.PI * 2);
        ctx.stroke();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-20 pointer-events-none"
      style={{ background: "transparent" }}
    />
  );
}

/**
 * Subtle noise texture overlay
 * Adds film-grain quality for depth
 */
export function NoiseOverlay() {
  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none opacity-5"
      style={{
        backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" result="noise" /></filter><rect width="100" height="100" fill="white" filter="url(%23noise)" /></svg>')`,
      }}
    />
  );
}

/**
 * Complete ambient background composition
 * Combines all background elements
 */
export function AmbientBackground() {
  return (
    <>
      <BackgroundGradient />
      <AmbientBlobs />
      <FloatingParticles />
      <NoiseOverlay />
    </>
  );
}
