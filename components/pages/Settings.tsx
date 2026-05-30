"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Save, RotateCcw } from "lucide-react";
import SettingsSlider from "@/components/widgets/SettingsSlider";
import SettingsInput from "@/components/widgets/SettingsInput";

export default function Settings() {
  const [weights, setWeights] = useState({
    headPose: 35,
    eyeAlertness: 25,
    expression: 20,
    yawnPenalty: 10,
    noisePenalty: 5,
  });

  const [settings, setSettings] = useState({
    serialPort: "/dev/ttyUSB0",
    sessionLabel: "Class Session - May 30, 2024",
    thresholdAttentive: 80,
    thresholdModerate: 55,
  });

  const handleWeightChange = (key: string, value: number) => {
    setWeights({ ...weights, [key]: value });
  };

  const handleSettingChange = (key: string, value: string | number) => {
    setSettings({ ...settings, [key]: value });
  };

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
      className="space-y-6 max-w-4xl"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold mb-2">Settings</h2>
        <p className="text-slate-400">Configure signal weights, thresholds, and system parameters</p>
      </motion.div>

      {/* Signal Weights Section */}
      <motion.div
        variants={itemVariants}
        className="glass-card glass-card-hover p-8 space-y-8"
      >
        <div>
          <h3 className="text-xl font-bold mb-2 text-slate-200">Signal Weights</h3>
          <p className="text-sm text-slate-400 mb-6">
            Adjust how much each signal contributes to the final attention score
          </p>
        </div>

        <SettingsSlider
          label="Head Pose Weight"
          value={weights.headPose}
          onChange={(value) => handleWeightChange("headPose", value)}
          description="How facing forward/away affects attention"
        />

        <SettingsSlider
          label="Eye Alertness Weight"
          value={weights.eyeAlertness}
          onChange={(value) => handleWeightChange("eyeAlertness", value)}
          description="Eye openness and focus tracking"
        />

        <SettingsSlider
          label="Expression Weight"
          value={weights.expression}
          onChange={(value) => handleWeightChange("expression", value)}
          description="Facial expression engagement signals"
        />

        <SettingsSlider
          label="Yawn Penalty"
          value={weights.yawnPenalty}
          onChange={(value) => handleWeightChange("yawnPenalty", value)}
          description="Penalty for detected yawning"
          isNegative
        />

        <SettingsSlider
          label="Noise Penalty"
          value={weights.noisePenalty}
          onChange={(value) => handleWeightChange("noisePenalty", value)}
          description="Classroom noise as distraction signal"
          isNegative
        />
      </motion.div>

      {/* Thresholds Section */}
      <motion.div
        variants={itemVariants}
        className="glass-card glass-card-hover p-8 space-y-6"
      >
        <div>
          <h3 className="text-xl font-bold mb-2 text-slate-200">Attention Thresholds</h3>
          <p className="text-sm text-slate-400 mb-6">
            Define score ranges for different attention levels
          </p>
        </div>

        <SettingsSlider
          label="Highly Attentive Threshold"
          value={settings.thresholdAttentive}
          onChange={(value) => handleSettingChange("thresholdAttentive", value)}
          min={50}
          max={100}
          description="Score above this = Highly Attentive"
        />

        <SettingsSlider
          label="Moderately Attentive Threshold"
          value={settings.thresholdModerate}
          onChange={(value) => handleSettingChange("thresholdModerate", value)}
          min={0}
          max={80}
          description="Score above this = Moderately Attentive"
        />
      </motion.div>

      {/* System Configuration Section */}
      <motion.div
        variants={itemVariants}
        className="glass-card glass-card-hover p-8 space-y-6"
      >
        <div>
          <h3 className="text-xl font-bold mb-2 text-slate-200">System Configuration</h3>
          <p className="text-sm text-slate-400 mb-6">
            Hardware and session settings
          </p>
        </div>

        <SettingsInput
          label="Serial Port"
          value={settings.serialPort}
          onChange={(value) => handleSettingChange("serialPort", value)}
          description="Arduino USB serial port (e.g., /dev/ttyUSB0 or COM3)"
        />

        <SettingsInput
          label="Session Label"
          value={settings.sessionLabel}
          onChange={(value) => handleSettingChange("sessionLabel", value)}
          description="Name/description for this classroom session"
        />
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        variants={itemVariants}
        className="flex gap-4"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-cyan-500/20 transition-smooth flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" />
          Save All Settings
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex-1 px-6 py-3 bg-slate-700/50 rounded-lg font-medium text-slate-200 hover:bg-slate-700 border border-slate-600 transition-smooth flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Reset to Defaults
        </motion.button>
      </motion.div>

      {/* Info Box */}
      <motion.div
        variants={itemVariants}
        className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg"
      >
        <p className="text-sm text-cyan-300">
          💡 <span className="font-semibold">Tip:</span> Weights must sum to 100 for balanced scoring. Adjust penalty weights to reduce false positives from background noise.
        </p>
      </motion.div>
    </motion.div>
  );
}
