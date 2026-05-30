"use client";

import { motion } from "framer-motion";
import KPICard from "@/components/widgets/KPICard";
import SeatingHeatmap from "@/components/widgets/SeatingHeatmap";
import AttentionTimeline from "@/components/widgets/AttentionTimeline";
import ComprehensionChart from "@/components/widgets/ComprehensionChart";
import RowAttentionChart from "@/components/widgets/RowAttentionChart";
import ActivityFeed from "@/components/widgets/ActivityFeed";
import InsightsPanel from "@/components/widgets/InsightsPanel";

export default function TeacherAnalytics() {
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
        <h2 className="text-3xl font-bold mb-2">Class Analytics</h2>
        <p className="text-slate-400">
          45-minute session • 30 students • May 30, 2024
        </p>
      </motion.div>

      {/* KPI Cards */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <KPICard
          title="Class Attention %"
          value="72.5%"
          change="+5.2%"
          icon="📊"
          color="from-cyan-500 to-blue-500"
        />
        <KPICard
          title="Most Distracted Minute"
          value="Minute 28"
          change="During Q&A"
          icon="⏰"
          color="from-amber-500 to-orange-500"
          isChange={false}
        />
        <KPICard
          title="Understood %"
          value="81%"
          change="+12%"
          icon="✅"
          color="from-emerald-500 to-teal-500"
        />
        <KPICard
          title="Students Needing Help"
          value="4"
          change="2 with partial"
          icon="🆘"
          color="from-rose-500 to-pink-500"
          isChange={false}
        />
      </motion.div>

      {/* Seating Heatmap */}
      <motion.div variants={itemVariants}>
        <SeatingHeatmap />
      </motion.div>

      {/* Timeline and Charts Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <AttentionTimeline />
        </motion.div>
        <motion.div variants={itemVariants}>
          <ComprehensionChart />
        </motion.div>
      </motion.div>

      {/* Bottom Row */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <RowAttentionChart />
        </motion.div>
        <motion.div variants={itemVariants}>
          <ActivityFeed />
        </motion.div>
      </motion.div>

      {/* Insights */}
      <motion.div variants={itemVariants}>
        <InsightsPanel />
      </motion.div>

      {/* Export Button */}
      <motion.div
        variants={itemVariants}
        className="flex gap-4"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-cyan-500/20 transition-smooth"
        >
          Export Session CSV
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex-1 px-6 py-3 bg-slate-700/50 rounded-lg font-medium text-slate-200 hover:bg-slate-700 border border-slate-600 transition-smooth"
        >
          Save Session
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
