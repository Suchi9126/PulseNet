"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";

interface FloatingParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

interface FloatingParticlesProps {
  count?: number;
  className?: string;
}

/**
 * Floating particles component for ambient background animation
 * Creates subtle, premium motion with organic particle movement
 */
export function FloatingParticles({ count = 20, className = "" }: FloatingParticlesProps) {
  const particles = useMemo<FloatingParticle[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 20 + 20,
      delay: Math.random() * 5,
      color: ["indigo", "purple", "blue"][Math.floor(Math.random() * 3)],
    }));
  }, [count]);

  const getColorClass = (color: string) => {
    const colors: Record<string, string> = {
      indigo: "bg-indigo-400/20",
      purple: "bg-purple-400/20",
      blue: "bg-blue-400/20",
    };
    return colors[color] || "bg-indigo-400/20";
  };

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute rounded-full ${getColorClass(particle.color)}`}
          initial={{
            x: `${particle.x}%`,
            y: `${particle.y}%`,
            opacity: 0,
          }}
          animate={{
            x: [`${particle.x}%`, `${particle.x + (Math.random() - 0.5) * 30}%`],
            y: [`${particle.y}%`, `${particle.y - 100}%`],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            filter: "blur(1px)",
          }}
        />
      ))}
    </div>
  );
}
