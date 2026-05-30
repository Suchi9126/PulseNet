"use client";

import { motion } from "framer-motion";

export default function SeatingHeatmap() {
  const rows = 6;
  const cols = 5;

  // Generate 30 students with random attention scores
  const students = Array.from({ length: rows * cols }, (_, i) => ({
    id: i + 1,
    score: Math.random() * 100,
  }));

  const getColor = (score: number) => {
    if (score >= 80) return "from-emerald-500 to-teal-500";
    if (score >= 60) return "from-cyan-500 to-blue-500";
    if (score >= 40) return "from-amber-500 to-orange-500";
    return "from-rose-500 to-red-500";
  };

  const getStatusLabel = (score: number) => {
    if (score >= 80) return "Highly";
    if (score >= 60) return "Moderate";
    if (score >= 40) return "Distracted";
    return "Drowsy";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card glass-card-hover p-8"
    >
      <h3 className="text-xl font-bold mb-6 text-slate-200">Classroom Seating Heatmap</h3>

      <div className="flex justify-center">
        <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {students.map((student, index) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.02 }}
              whileHover={{ scale: 1.1 }}
              className="relative"
              title={`Student ${student.id}: ${getStatusLabel(student.score)}`}
            >
              <div
                className={`w-16 h-16 bg-gradient-to-br ${getColor(student.score)} rounded-lg flex items-center justify-center cursor-pointer shadow-lg hover:shadow-xl transition-smooth`}
              >
                <div className="text-center">
                  <p className="text-white font-bold text-sm">{student.id}</p>
                  <p className="text-white text-xs font-semibold">
                    {Math.round(student.score)}
                  </p>
                </div>

                {/* Glow effect for high attention */}
                {student.score >= 80 && (
                  <motion.div
                    animate={{
                      boxShadow: [
                        "0 0 0px rgba(16, 185, 129, 0)",
                        "0 0 20px rgba(16, 185, 129, 0.8)",
                        "0 0 0px rgba(16, 185, 129, 0)",
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 rounded-lg"
                  />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex flex-wrap gap-6 justify-center mt-8 pt-6 border-t border-slate-700"
      >
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gradient-to-br from-emerald-500 to-teal-500 rounded"></div>
          <span className="text-sm text-slate-400">Highly Attentive (≥80)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gradient-to-br from-cyan-500 to-blue-500 rounded"></div>
          <span className="text-sm text-slate-400">Moderate (60-79)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gradient-to-br from-amber-500 to-orange-500 rounded"></div>
          <span className="text-sm text-slate-400">Distracted (40-59)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gradient-to-br from-rose-500 to-red-500 rounded"></div>
          <span className="text-sm text-slate-400">Drowsy (&lt;40)</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
