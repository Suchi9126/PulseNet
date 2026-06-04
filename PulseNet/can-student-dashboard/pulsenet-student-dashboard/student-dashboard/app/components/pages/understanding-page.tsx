"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import {
  QuickFeedbackButton,
  DoubtInputPanel,
  ConfusionMeter,
  NotesBookmarks,
} from "@/app/components/understanding";

/**
 * Understanding tab - AI assistant with feedback buttons, doubt input, confusion meter, and notes
 */
export function UnderstandingPageContent() {
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<string | null>(null);
  const [lastQuestion, setLastQuestion] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const handleFeedback = (type: string) => {
    setFeedbackSubmitted(type);
    setTimeout(() => setFeedbackSubmitted(null), 2000);
  };

  const handleDoubtSubmit = (message: string) => {
    setLastQuestion(message);
    console.log("Question submitted:", message);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header with AI Assistant intro */}
      <motion.div variants={itemVariants} className="space-y-3">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-200 via-purple-200 to-blue-200 bg-clip-text text-transparent">
            AI Learning Assistant
          </h2>
        </div>
        <p className="text-indigo-200/70 text-lg">
          Personalized help with instant concept clarification and peer support
        </p>
      </motion.div>

      {/* Quick Feedback Section */}
      <motion.div variants={itemVariants} className="space-y-4">
        <h3 className="text-xl font-semibold text-indigo-100">
          Quick Feedback
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <QuickFeedbackButton
            label="Didn't Understand"
            icon="😕"
            color="blue"
            onClick={() => handleFeedback("didn't-understand")}
          />
          <QuickFeedbackButton
            label="Too Fast"
            icon="⚡"
            color="amber"
            onClick={() => handleFeedback("too-fast")}
          />
          <QuickFeedbackButton
            label="Need Example"
            icon="📝"
            color="emerald"
            onClick={() => handleFeedback("need-example")}
          />
          <QuickFeedbackButton
            label="Repeat Concept"
            icon="🔄"
            color="purple"
            onClick={() => handleFeedback("repeat-concept")}
          />
        </div>

        {/* Feedback confirmation */}
        {feedbackSubmitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="p-3 rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-sm"
          >
            ✓ Feedback received! Adjusting explanation...
          </motion.div>
        )}
      </motion.div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Doubt Input (takes 2 columns) */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 space-y-6"
        >
          <DoubtInputPanel onSubmit={handleDoubtSubmit} />

          {/* Last question display */}
          {lastQuestion && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-400/20"
            >
              <p className="text-xs text-indigo-200/60 mb-1">
                Your last question:
              </p>
              <p className="text-sm text-indigo-100 italic">"{lastQuestion}"</p>
              <p className="text-xs text-indigo-200/50 mt-2">
                ✓ Your question has been sent to the AI tutor
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Right: Confusion Meter */}
        <motion.div variants={itemVariants}>
          <ConfusionMeter
            confusedStudents={12}
            totalStudents={47}
            currentConcept="Quadratic Equations"
          />
        </motion.div>
      </div>

      {/* Saved Notes Section */}
      <motion.div variants={itemVariants}>
        <NotesBookmarks />
      </motion.div>

      {/* Additional resources hint */}
      <motion.div
        variants={itemVariants}
        className="p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-400/20"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-lg bg-blue-500/20 flex-shrink-0">
            <Zap className="w-5 h-5 text-blue-300" />
          </div>
          <div>
            <h4 className="font-semibold text-blue-100 mb-1">
              Pro Tip: Use Bookmarks
            </h4>
            <p className="text-sm text-blue-200/80">
              Save important concepts and formulas for quick review. Your notes sync across all devices and are always available during study sessions.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
