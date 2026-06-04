"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mic, Image, Send } from "lucide-react";

interface DoubtInputPanelProps {
  onSubmit?: (message: string) => void;
}

/**
 * Interactive doubt/question input panel with voice and attachment placeholders
 */
export function DoubtInputPanel({ onSubmit }: DoubtInputPanelProps) {
  const [input, setInput] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    if (input.trim()) {
      setIsSubmitting(true);
      onSubmit?.(input);
      setInput("");
      setTimeout(() => setIsSubmitting(false), 600);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="w-full p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-indigo-400/20 transition-colors"
    >
      {/* Header */}
      <h3 className="text-lg font-semibold text-indigo-100 mb-4">
        Ask Your Doubt
      </h3>

      {/* Input area */}
      <motion.div
        animate={{
          boxShadow: isFocused
            ? "0 0 30px rgba(99, 102, 241, 0.2)"
            : "0 0 0px rgba(99, 102, 241, 0)",
        }}
        transition={{ duration: 0.3 }}
        className="p-4 rounded-xl bg-white/3 border border-white/10 focus-within:border-indigo-400/40 transition-colors"
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Type your question or describe what's confusing..."
          className="w-full bg-transparent text-indigo-100 placeholder-indigo-300/40 outline-none resize-none text-sm leading-relaxed"
          rows={4}
        />
      </motion.div>

      {/* Action buttons */}
      <div className="mt-4 flex items-center justify-between gap-3">
        {/* Left: Input action buttons */}
        <div className="flex gap-2">
          {/* Voice input placeholder */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 rounded-lg bg-purple-500/20 border border-purple-400/30 hover:border-purple-300/50 hover:bg-purple-500/30 transition-colors group"
            title="Voice input (coming soon)"
          >
            <Mic className="w-5 h-5 text-purple-300 group-hover:text-purple-200 transition-colors" />
          </motion.button>

          {/* Screenshot attachment placeholder */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 rounded-lg bg-blue-500/20 border border-blue-400/30 hover:border-blue-300/50 hover:bg-blue-500/30 transition-colors group"
            title="Attach screenshot (coming soon)"
          >
            <Image className="w-5 h-5 text-blue-300 group-hover:text-blue-200 transition-colors" />
          </motion.button>
        </div>

        {/* Right: Send button */}
        <motion.button
          onClick={handleSubmit}
          whileHover={{ scale: input.trim() ? 1.05 : 1 }}
          whileTap={{ scale: input.trim() ? 0.95 : 1 }}
          disabled={!input.trim() || isSubmitting}
          className="flex items-center gap-2 px-5 py-2 rounded-lg bg-indigo-600/40 border border-indigo-400/40 hover:border-indigo-300/60 hover:bg-indigo-600/60 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {isSubmitting ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              <Send className="w-4 h-4 text-indigo-300" />
            </motion.div>
          ) : (
            <Send className="w-4 h-4 text-indigo-300" />
          )}
          <span className="text-sm font-medium text-indigo-200">
            {isSubmitting ? "Sending..." : "Send"}
          </span>
        </motion.button>
      </div>

      {/* Character count and hint */}
      <motion.p
        className="mt-3 text-xs text-indigo-200/40 text-right"
        animate={{ opacity: isFocused ? 1 : 0.5 }}
      >
        {input.length > 0 && `${input.length} characters`}
        {input.length === 0 && "Be specific for better help"}
      </motion.p>
    </motion.div>
  );
}
