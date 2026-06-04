"use client";

import React from "react";
import { motion } from "framer-motion";

export type AttentionState = "high" | "moderate" | "distracted" | "drowsy";

interface AttentionOrbProps {
  attention: number; // 0-100
  state?: AttentionState;
}

/**
 * Elegant Attention Orb with subtle breathing animation
 * Represents student attention with mood-aware coloring and elegant glow
 * States: high (teal/blue calm) → moderate (amber) → distracted (purple/orange) → drowsy (violet-red dim)
 */
export function AttentionOrb({
  attention = 75,
  state,
}: AttentionOrbProps) {
  // Auto-determine state from score if not provided
  const determinedState: AttentionState = state || getStateFromScore(attention);

  // Elegant state configuration with subtle animations
  const stateConfig = {
    high: {
      label: "Focused",
      orbGradient: "from-cyan-400 via-blue-500 to-blue-600",
      glowColor: "rgba(34, 211, 238, 0.35)",
      shadowColor: "rgba(59, 130, 246, 0.25)",
      textColor: "text-cyan-200",
      accentColor: "rgba(34, 211, 238, 0.25)",
      breatheDuration: 3.5,
      breatheScale: 1.07,
    },
    moderate: {
      label: "Alert",
      orbGradient: "from-amber-300 via-orange-400 to-orange-500",
      glowColor: "rgba(217, 119, 6, 0.3)",
      shadowColor: "rgba(251, 146, 60, 0.2)",
      textColor: "text-amber-100",
      accentColor: "rgba(251, 146, 60, 0.2)",
      breatheDuration: 3.8,
      breatheScale: 1.06,
    },
    distracted: {
      label: "Distracted",
      orbGradient: "from-purple-400 via-pink-500 to-orange-400",
      glowColor: "rgba(168, 85, 247, 0.32)",
      shadowColor: "rgba(249, 115, 22, 0.25)",
      textColor: "text-purple-100",
      accentColor: "rgba(249, 115, 22, 0.28)",
      breatheDuration: 2.8, // Faster for instability
      breatheScale: 1.05,
    },
    drowsy: {
      label: "Drowsy",
      orbGradient: "from-violet-500 via-purple-600 to-red-700",
      glowColor: "rgba(109, 40, 217, 0.25)",
      shadowColor: "rgba(220, 38, 38, 0.15)",
      textColor: "text-violet-200",
      accentColor: "rgba(220, 38, 38, 0.18)",
      breatheDuration: 4.2, // Slower, more lethargic
      breatheScale: 1.04,
    },
  };

  const config = stateConfig[determinedState];

  return (
    <div className="flex flex-col items-center justify-center gap-6">
      {/* Main orb container with breathing effect */}
      <motion.div
        className="relative w-72 h-72"
        animate={{
          scale: [1, config.breatheScale, 1],
        }}
        transition={{
          duration: config.breatheDuration,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      >
        {/* Outer glow layer - subtle backdrop */}
        <motion.div
          className="absolute -inset-8 rounded-full opacity-0"
          animate={{
            boxShadow: [
              `0 0 30px ${config.glowColor}, inset 0 0 40px ${config.shadowColor}`,
              `0 0 50px ${config.glowColor}, inset 0 0 60px ${config.shadowColor}`,
              `0 0 30px ${config.glowColor}, inset 0 0 40px ${config.shadowColor}`,
            ],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: config.breatheDuration,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />

        {/* Primary orb */}
        <motion.div
          className={`absolute inset-0 rounded-full bg-gradient-to-br ${config.orbGradient} shadow-2xl overflow-hidden border border-white/20`}
          animate={{
            boxShadow: [
              `0 0 40px ${config.glowColor}, 0 0 80px ${config.shadowColor}`,
              `0 0 60px ${config.glowColor}, 0 0 120px ${config.shadowColor}`,
              `0 0 40px ${config.glowColor}, 0 0 80px ${config.shadowColor}`,
            ],
          }}
          transition={{
            duration: config.breatheDuration,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        >
          {/* Inner radial shine/reflection */}
          <div className="absolute inset-0 rounded-full bg-gradient-radial from-white/15 via-transparent to-transparent" />

          {/* Subtle rotating ring */}
          <motion.div
            className="absolute inset-6 rounded-full border border-white/15"
            animate={{ rotate: 360 }}
            transition={{
              duration: determinedState === "drowsy" ? 50 : 40,
              ease: "linear",
              repeat: Infinity,
            }}
          />

          {/* Center score display */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 z-10">
            {/* Attention percentage with subtle glow */}
            <motion.div
              className={`text-7xl font-light tracking-tight ${config.textColor}`}
              animate={{
                textShadow: [
                  `0 0 15px ${config.glowColor}`,
                  `0 0 30px ${config.glowColor}`,
                  `0 0 15px ${config.glowColor}`,
                ],
                opacity: [0.9, 1, 0.9],
              }}
              transition={{
                duration: config.breatheDuration,
                ease: "easeInOut",
                repeat: Infinity,
              }}
            >
              {Math.round(attention)}
            </motion.div>

            {/* Percentage symbol */}
            <motion.span
              className={`text-4xl font-light ${config.textColor} -mt-3 opacity-70`}
              animate={{ opacity: [0.6, 0.8, 0.6] }}
              transition={{
                duration: config.breatheDuration,
                ease: "easeInOut",
                repeat: Infinity,
              }}
            >
              %
            </motion.span>

            {/* State label */}
            <motion.p
              className={`text-sm font-medium tracking-widest ${config.textColor} opacity-70 mt-2`}
              animate={{ opacity: [0.5, 0.8, 0.5] }}
              transition={{
                duration: config.breatheDuration,
                ease: "easeInOut",
                repeat: Infinity,
              }}
            >
              {config.label}
            </motion.p>
          </div>

          {/* Floating accent particles - subtle and sparse */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-1 h-1 rounded-full"
              style={{
                backgroundColor: config.accentColor,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, Math.sin(i * 1.2) * 20, 0],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 5 + i * 0.8,
                ease: "easeInOut",
                repeat: Infinity,
              }}
              initial={{
                left: `${30 + i * 20}%`,
                top: `${60 + i * 10}%`,
              }}
            />
          ))}
        </motion.div>

        {/* Outer breathing ring - very subtle */}
        <motion.div
          className={`absolute -inset-12 rounded-full border border-white/10`}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: config.breatheDuration + 0.5,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />
      </motion.div>

      {/* Subtle status text below orb */}
      <motion.div
        className="text-xs text-white/30 font-medium tracking-wider"
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{
          duration: config.breatheDuration,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      >
        Attention Level
      </motion.div>
    </div>
  );
}

/**
 * Determine attention state from score
 */
function getStateFromScore(score: number): AttentionState {
  if (score >= 80) return "high";
  if (score >= 60) return "moderate";
  if (score >= 40) return "distracted";
  return "drowsy";
}
}
