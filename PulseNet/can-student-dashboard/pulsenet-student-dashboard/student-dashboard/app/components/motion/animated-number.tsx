"use client";

import React, { useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

interface AnimatedNumberProps {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  className?: string;
  duration?: number;
}

/**
 * Number component with smooth interpolation animation
 * Displays numbers that count up smoothly to target value
 */
export function AnimatedNumber({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  className = "",
  duration = 2,
}: AnimatedNumberProps) {
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => {
    const toFixed = decimals === 0 
      ? Math.round(latest)
      : Number(latest.toFixed(decimals));
    return `${prefix}${toFixed}${suffix}`;
  });

  useEffect(() => {
    const controls = motionValue.animate(value, {
      duration: duration,
      ease: "easeOut",
    });

    return () => controls?.stop();
  }, [value, motionValue, duration]);

  return (
    <motion.span className={className}>
      {rounded}
    </motion.span>
  );
}
