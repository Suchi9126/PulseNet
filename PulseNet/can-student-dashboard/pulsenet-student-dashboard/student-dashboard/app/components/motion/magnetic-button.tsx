"use client";

import React, { useRef, useState, ReactNode } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  magneticStrength?: number;
  glowColor?: string;
}

/**
 * Button with magnetic cursor attraction and smooth feedback
 * Creates premium, interactive feel with gentle motion
 */
export function MagneticButton({
  children,
  onClick,
  className = "",
  magneticStrength = 0.3,
  glowColor = "rgba(99, 102, 241, 0.3)",
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Calculate distance and attraction
    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;
    const distance = Math.sqrt(distX * distX + distY * distY);

    // Magnetic pull effect (activate within 100px)
    if (distance < 100) {
      setOffset({
        x: distX * magneticStrength * (1 - distance / 100),
        y: distY * magneticStrength * (1 - distance / 100),
      });
    }
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`relative transition-all duration-300 ${className}`}
    >
      {/* Glow effect on hover */}
      <motion.div
        className="absolute inset-0 rounded-lg pointer-events-none blur-md"
        animate={{
          boxShadow: offset.x !== 0 || offset.y !== 0
            ? `0 0 20px ${glowColor}`
            : "0 0 0px transparent",
        }}
        transition={{ duration: 0.2 }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.button>
  );
}
