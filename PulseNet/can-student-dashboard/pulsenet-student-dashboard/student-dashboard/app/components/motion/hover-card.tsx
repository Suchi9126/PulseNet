"use client";

import React, { useRef, useState, ReactNode } from "react";
import { motion } from "framer-motion";

interface HoverCardProps {
  children: ReactNode;
  glowColor?: string;
  className?: string;
  delay?: number;
}

/**
 * Card with hover glow, soft tilt, and dynamic blur effects
 * Provides premium motion polish with subtle 3D feel
 */
export function HoverCard({
  children,
  glowColor = "rgba(99, 102, 241, 0.4)",
  className = "",
  delay = 0,
}: HoverCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate rotation for tilt effect (subtle: ±8 degrees max)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 8;
    const rotateY = ((centerX - x) / centerX) * 8;

    setMousePosition({ x, y });

    ref.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    if (ref.current) {
      ref.current.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-all duration-300 ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Glow effect container */}
      <motion.div
        animate={{
          boxShadow: isHovering
            ? `0 0 40px ${glowColor}, 0 0 80px ${glowColor}`
            : `0 0 0px ${glowColor}`,
        }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 rounded-2xl pointer-events-none"
      />

      {/* Dynamic blur backdrop on hover */}
      <motion.div
        animate={{
          backdropFilter: isHovering ? "blur(8px)" : "blur(0px)",
          opacity: isHovering ? 1 : 0.5,
        }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 rounded-2xl pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
