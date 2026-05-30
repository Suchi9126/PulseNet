"use client";

import { motion } from "framer-motion";
import { Camera, Wifi, Volume2, AlertCircle } from "lucide-react";
import AttentionScoreWidget from "@/components/widgets/AttentionScoreWidget";
import SignalCard from "@/components/widgets/SignalCard";
import ComprehensionButtons from "@/components/widgets/ComprehensionButtons";
import HardwareStatus from "@/components/widgets/HardwareStatus";
import TrendSparkline from "@/components/widgets/TrendSparkline";
import MotivationalPanel from "@/components/widgets/MotivationalPanel";

export default function StudentLiveMonitor() {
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
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold mb-2">Live Student Monitor</h2>
        <p className="text-slate-400">Real-time attention tracking and feedback</p>
      </motion.div>

      {/* Main Grid */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Camera Feed */}
        <motion.div
          variants={itemVariants}
          className="glass-card glass-card-hover p-6 lg:col-span-1 flex flex-col items-center justify-center min-h-80"
        >
          <motion.div
            animate={{
              boxShadow: [
                "0 0 20px rgba(6, 182, 212, 0.3)",
                "0 0 30px rgba(6, 182, 212, 0.6)",
                "0 0 20px rgba(6, 182, 212, 0.3)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-32 h-32 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center border-2 border-cyan-400/50"
          >
            <Camera className="w-12 h-12 text-white" />
          </motion.div>
          <p className="mt-4 text-slate-300 font-medium">Live Camera Feed</p>
          <p className="text-xs text-slate-500 mt-1">Connected • 30 FPS</p>
        </motion.div>

        {/* Attention Score Widget */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <AttentionScoreWidget />
        </motion.div>
      </motion.div>

      {/* Signals Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <SignalCard
          title="Head Pose"
          percentage={85}
          icon="🎯"
          color="from-cyan-500 to-blue-500"
        />
        <SignalCard
          title="Eye Alertness"
          percentage={78}
          icon="👁️"
          color="from-emerald-500 to-teal-500"
        />
        <SignalCard
          title="Expression"
          percentage={72}
          icon="😊"
          color="from-amber-500 to-orange-500"
        />
        <SignalCard
          title="Yawn/Fatigue"
          percentage={92}
          icon="😴"
          color="from-rose-500 to-pink-500"
        />
      </motion.div>

      {/* Comprehension Buttons */}
      <motion.div variants={itemVariants}>
        <ComprehensionButtons />
      </motion.div>

      {/* Bottom Row */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <motion.div variants={itemVariants}>
          <HardwareStatus />
        </motion.div>

        <motion.div variants={itemVariants}>
          <TrendSparkline />
        </motion.div>

        <motion.div variants={itemVariants}>
          <MotivationalPanel />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
