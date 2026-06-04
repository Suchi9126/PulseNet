"use client";

import React from "react";
import { motion } from "framer-motion";

interface AICompanionProps {
  mood: "focused" | "distracted" | "drowsy" | "confused";
  energyLevel: number; // 0-100
}

const moodConfig = {
  focused: {
    bodyColor: "from-indigo-400 to-indigo-600",
    eyeColor: "bg-emerald-300",
    accentColor: "rgb(16, 185, 129)",
    posture: { y: 0, rotation: 0 },
    breathing: { scale: [1, 1.08, 1] },
  },
  distracted: {
    bodyColor: "from-amber-400 to-amber-600",
    eyeColor: "bg-amber-300",
    accentColor: "rgb(217, 119, 6)",
    posture: { y: 8, rotation: -5 },
    breathing: { scale: [1, 1.12, 1] },
  },
  drowsy: {
    bodyColor: "from-blue-400 to-blue-600",
    eyeColor: "bg-blue-300",
    accentColor: "rgb(59, 130, 246)",
    posture: { y: 12, rotation: -8 },
    breathing: { scale: [1, 1.04, 1] },
  },
  confused: {
    bodyColor: "from-purple-400 to-purple-600",
    eyeColor: "bg-purple-300",
    accentColor: "rgb(139, 92, 246)",
    posture: { y: 4, rotation: 12 },
    breathing: { scale: [1, 1.1, 1] },
  },
};

/**
 * Abstract AI Learning Companion figurine
 * Reacts to mood states with posture, animation, and color changes
 */
export function AICompanion({ mood, energyLevel }: AICompanionProps) {
  const config = moodConfig[mood];

  return (
    <div className="relative w-48 h-64 flex items-center justify-center">
      {/* Ambient glow background */}
      <motion.div
        animate={{
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 3,
          ease: "easeInOut",
          repeat: Infinity,
        }}
        className={`absolute inset-0 rounded-full blur-3xl bg-gradient-to-br ${config.bodyColor} opacity-20 -z-10`}
      />

      {/* Main figurine container */}
      <motion.div
        animate={{
          y: config.posture.y,
          rotate: config.posture.rotation,
          scale: config.breathing.scale,
        }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity,
          delay: 0,
        }}
        className="relative"
      >
        {/* Head - Rounded form */}
        <motion.div
          animate={{
            rotateZ: mood === "confused" ? [-3, 3, -3] : 0,
          }}
          transition={{
            duration: 2,
            ease: "easeInOut",
            repeat: Infinity,
          }}
          className={`w-16 h-16 rounded-full bg-gradient-to-br ${config.bodyColor} mx-auto mb-2 relative shadow-lg`}
        >
          {/* Eyes */}
          <div className="absolute inset-0 flex items-center justify-center gap-3">
            <motion.div
              animate={{
                scale:
                  mood === "drowsy"
                    ? [1, 0.3, 1]
                    : mood === "distracted"
                      ? [1, 0.8, 1]
                      : [1],
              }}
              transition={{
                duration: mood === "drowsy" ? 1.5 : 2,
                ease: "easeInOut",
                repeat: Infinity,
              }}
              className={`w-2 h-2 rounded-full ${config.eyeColor}`}
            />
            <motion.div
              animate={{
                scale:
                  mood === "drowsy"
                    ? [1, 0.3, 1]
                    : mood === "distracted"
                      ? [1, 0.8, 1]
                      : [1],
              }}
              transition={{
                duration: mood === "drowsy" ? 1.5 : 2,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 0.1,
              }}
              className={`w-2 h-2 rounded-full ${config.eyeColor}`}
            />
          </div>

          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent rounded-full" />
        </motion.div>

        {/* Torso - Larger form */}
        <motion.div
          animate={{
            scaleY: [1, 1.1, 1],
          }}
          transition={{
            duration: 2.5,
            ease: "easeInOut",
            repeat: Infinity,
          }}
          className={`w-20 h-24 rounded-xl bg-gradient-to-b ${config.bodyColor} mx-auto mb-3 relative shadow-lg overflow-hidden`}
        >
          {/* Inner glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />

          {/* Animated energy lines */}
          <motion.div
            animate={{
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 1.5,
              ease: "easeInOut",
              repeat: Infinity,
            }}
            className="absolute w-full h-full flex flex-col items-center justify-center gap-1"
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  width: [`${40 + i * 10}%`, `${60 + i * 5}%`, `${40 + i * 10}%`],
                }}
                transition={{
                  duration: 1.5,
                  ease: "easeInOut",
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
                className="h-0.5 bg-white/30 rounded-full"
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Base - Grounding form */}
        <motion.div
          animate={{
            scaleX: mood === "distracted" ? [1, 1.15, 1] : [1],
          }}
          transition={{
            duration: 2,
            ease: "easeInOut",
            repeat: Infinity,
          }}
          className={`w-24 h-6 rounded-b-2xl bg-gradient-to-b ${config.bodyColor} mx-auto relative shadow-lg opacity-80`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-b-2xl" />
        </motion.div>

        {/* Floating accent particles */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              x: [0, Math.cos(i) * 30, 0],
              y: [-20 - i * 10, -40 - i * 10, -20 - i * 10],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2 + i * 0.3,
              ease: "easeOut",
              repeat: Infinity,
              delay: i * 0.3,
            }}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{
              background: config.accentColor,
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}

        {/* Mood indicator halo */}
        <motion.div
          animate={{
            opacity: [0.4, 0.8, 0.4],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2.5,
            ease: "easeInOut",
            repeat: Infinity,
          }}
          className="absolute -inset-6 rounded-full border-2 border-transparent"
          style={{
            borderColor: `${config.accentColor}40`,
          }}
        />
      </motion.div>

      {/* Mood label */}
      <motion.div
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{
          duration: 3,
          ease: "easeInOut",
          repeat: Infinity,
        }}
        className="absolute bottom-0 left-0 right-0 text-center"
      >
        <p className="text-xs font-semibold text-indigo-200/70 capitalize">
          {mood}
        </p>
        <div className="w-16 h-1 bg-white/5 rounded-full mx-auto mt-1 overflow-hidden mt-2">
          <motion.div
            animate={{ width: `${energyLevel}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full"
          />
        </div>
      </motion.div>
    </div>
  );
}
