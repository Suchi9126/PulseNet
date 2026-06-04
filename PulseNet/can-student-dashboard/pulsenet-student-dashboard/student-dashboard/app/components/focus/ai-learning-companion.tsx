"use client";

import React from "react";
import { motion } from "framer-motion";

export type StudentState = "focused" | "distracted" | "drowsy" | "confused";

interface AILearningCompanionProps {
  state?: StudentState;
  message?: string;
}

/**
 * AI Learning Companion panel - Holographic figurine reacting to student state
 * Displays on right side of Live Focus tab with floating animations and AI message
 */
export function AILearningCompanion({
  state = "focused",
  message,
}: AILearningCompanionProps) {
  // State configuration for animations and styling
  const stateConfig = {
    focused: {
      orbGradient: "from-blue-400/80 via-cyan-400/70 to-blue-500/80",
      glowColor: "rgba(34, 211, 238, 0.3)",
      eyeColor: "rgba(34, 211, 238, 0.8)",
      messageColor: "text-cyan-100",
      messageBg: "bg-cyan-500/10 border-cyan-400/20",
      breatheDuration: 3,
      wobbleDuration: 0,
      messageDefault:
        "Great focus! Keep up this momentum.",
    },
    distracted: {
      orbGradient: "from-amber-400/75 via-orange-400/65 to-amber-500/75",
      glowColor: "rgba(217, 119, 6, 0.25)",
      eyeColor: "rgba(217, 119, 6, 0.7)",
      messageColor: "text-amber-100",
      messageBg: "bg-amber-500/10 border-amber-400/20",
      breatheDuration: 2.5,
      wobbleDuration: 0.4,
      messageDefault: "Let's refocus. You've got this!",
    },
    drowsy: {
      orbGradient: "from-violet-500/70 via-purple-500/60 to-violet-600/70",
      glowColor: "rgba(109, 40, 217, 0.2)",
      eyeColor: "rgba(109, 40, 217, 0.5)",
      messageColor: "text-violet-200",
      messageBg: "bg-violet-500/10 border-violet-400/20",
      breatheDuration: 4.5,
      wobbleDuration: 0,
      messageDefault: "Take a break soon. You need rest.",
    },
    confused: {
      orbGradient: "from-pink-400/75 via-purple-400/65 to-pink-500/75",
      glowColor: "rgba(236, 72, 153, 0.25)",
      eyeColor: "rgba(236, 72, 153, 0.7)",
      messageColor: "text-pink-100",
      messageBg: "bg-pink-500/10 border-pink-400/20",
      breatheDuration: 2.8,
      wobbleDuration: 0.35,
      messageDefault: "Need help understanding? Ask me!",
    },
  };

  const config = stateConfig[state];
  const displayMessage = message || config.messageDefault;

  // Primary breathing animation
  const breatheVariants = {
    animate: {
      scale: [1, 1.06, 1],
      transition: {
        duration: config.breatheDuration,
        ease: "easeInOut",
        repeat: Infinity,
      },
    },
  };

  // Wobble for distracted/confused states
  const wobbleVariants = {
    animate:
      config.wobbleDuration > 0
        ? {
            x: [0, 4, -4, 0],
            transition: {
              duration: config.wobbleDuration,
              ease: "easeInOut",
              repeat: Infinity,
            },
          }
        : {},
  };

  // Eye animation - blink for drowsy, wider for confused
  const eyeVariants = {
    focused: {
      scaleY: [1, 1, 1],
      transition: {
        duration: config.breatheDuration,
        ease: "easeInOut",
        repeat: Infinity,
      },
    },
    distracted: {
      scaleY: [1, 0.8, 1],
      transition: {
        duration: config.breatheDuration,
        ease: "easeInOut",
        repeat: Infinity,
      },
    },
    drowsy: {
      scaleY: [0.3, 0.3, 1, 0.3],
      transition: {
        duration: config.breatheDuration,
        times: [0, 0.3, 0.7, 1],
        ease: "easeInOut",
        repeat: Infinity,
      },
    },
    confused: {
      scaleY: [1, 0.5, 1],
      transition: {
        duration: 1.2,
        ease: "easeInOut",
        repeat: Infinity,
      },
    },
  };

  // Glow pulse animation
  const glowVariants = {
    animate: {
      boxShadow: [
        `0 0 20px ${config.glowColor}, inset 0 0 20px ${config.glowColor}`,
        `0 0 40px ${config.glowColor}, inset 0 0 40px ${config.glowColor}`,
        `0 0 20px ${config.glowColor}, inset 0 0 20px ${config.glowColor}`,
      ],
      transition: {
        duration: config.breatheDuration,
        ease: "easeInOut",
        repeat: Infinity,
      },
    },
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-start pt-8 px-6">
      {/* Holographic figurine container */}
      <motion.div
        variants={wobbleVariants}
        animate="animate"
        className="relative"
      >
        {/* Outer holographic glow */}
        <motion.div
          className={`absolute -inset-6 rounded-full bg-gradient-to-br ${config.orbGradient} opacity-20 blur-xl`}
          animate={{
            opacity: [0.15, 0.3, 0.15],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: config.breatheDuration,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />

        {/* Main orb figure */}
        <motion.div
          variants={breatheVariants}
          animate="animate"
          className={`relative w-56 h-56 rounded-full bg-gradient-to-br ${config.orbGradient} border border-white/20 overflow-hidden shadow-2xl`}
        >
          {/* Inner radial shine */}
          <div className="absolute inset-0 rounded-full bg-gradient-radial from-white/20 via-transparent to-transparent" />

          {/* Subtle rotating ring */}
          <motion.div
            className="absolute inset-8 rounded-full border border-white/10"
            animate={{ rotate: 360 }}
            transition={{
              duration: state === "drowsy" ? 60 : 45,
              ease: "linear",
              repeat: Infinity,
            }}
          />

          {/* Face: Eyes and expression area */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
            {/* Eyes container */}
            <div className="flex gap-8">
              {/* Left eye */}
              <motion.div
                className="relative w-4 h-6 rounded-full bg-white/30 border border-white/40 flex items-center justify-center"
                variants={eyeVariants}
                animate={state}
              >
                <motion.div
                  className="w-2 h-3 bg-white/70 rounded-full"
                  animate={{
                    opacity: [1, state === "drowsy" ? 0.3 : 0.8, 1],
                  }}
                  transition={{
                    duration: state === "drowsy" ? 3 : 1.5,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }}
                />
              </motion.div>

              {/* Right eye */}
              <motion.div
                className="relative w-4 h-6 rounded-full bg-white/30 border border-white/40 flex items-center justify-center"
                variants={eyeVariants}
                animate={state}
              >
                <motion.div
                  className="w-2 h-3 bg-white/70 rounded-full"
                  animate={{
                    opacity: [1, state === "drowsy" ? 0.3 : 0.8, 1],
                  }}
                  transition={{
                    duration: state === "drowsy" ? 3 : 1.5,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }}
                />
              </motion.div>
            </div>

            {/* Subtle mouth expression line */}
            <motion.div
              className="w-12 h-0.5 rounded-full bg-white/20"
              animate={{
                scaleX: [1, state === "confused" ? 0.7 : 1, 1],
                opacity: [0.3, state === "confused" ? 0.6 : 0.3, 0.3],
              }}
              transition={{
                duration: config.breatheDuration,
                ease: "easeInOut",
                repeat: Infinity,
              }}
            />
          </div>

          {/* Holographic scan lines - very subtle */}
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: config.breatheDuration * 1.5,
              ease: "easeInOut",
              repeat: Infinity,
            }}
            style={{
              backgroundImage:
                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)",
            }}
          />
        </motion.div>

        {/* Glow effect behind orb */}
        <motion.div
          variants={glowVariants}
          animate="animate"
          className="absolute -inset-4 rounded-full -z-10"
        />
      </motion.div>

      {/* AI Message bubble */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className={`mt-8 px-4 py-3 rounded-2xl border ${config.messageBg} backdrop-blur-md w-full max-w-xs`}
      >
        <motion.p
          className={`text-sm font-medium leading-relaxed ${config.messageColor} text-center`}
          animate={{ opacity: [0.8, 1, 0.8] }}
          transition={{
            duration: config.breatheDuration * 1.2,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        >
          {displayMessage}
        </motion.p>
      </motion.div>

      {/* Status indicator */}
      <motion.div className="mt-6 flex flex-col items-center gap-2">
        <motion.div
          className="w-2 h-2 rounded-full bg-white/40"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: config.breatheDuration,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />
        <p className="text-xs text-white/30 font-medium tracking-wider capitalize">
          {state}
        </p>
      </motion.div>
    </div>
  );
}
