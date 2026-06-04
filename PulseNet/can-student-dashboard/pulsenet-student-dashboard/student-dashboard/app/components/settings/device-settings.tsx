"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Camera, Mic, Activity, Wifi } from "lucide-react";

interface DeviceSetting {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
  icon: React.ReactNode;
  status?: string;
}

interface DeviceSettingsProps {
  settings?: DeviceSetting[];
  onSettingChange?: (id: string, enabled: boolean) => void;
}

/**
 * Device settings with camera, microphone, and sensor controls
 */
export function DeviceSettings({
  onSettingChange,
}: DeviceSettingsProps) {
  const [devices, setDevices] = useState<DeviceSetting[]>([
    {
      id: "camera",
      label: "Camera",
      description: "Enable camera for attention tracking",
      enabled: true,
      icon: <Camera className="w-5 h-5" />,
      status: "Connected",
    },
    {
      id: "microphone",
      label: "Microphone",
      description: "Enable microphone for voice input and analysis",
      enabled: false,
      icon: <Mic className="w-5 h-5" />,
      status: "Disconnected",
    },
    {
      id: "sensor-sync",
      label: "Sensor Sync",
      description: "Sync with wearable devices for biometric data",
      enabled: false,
      icon: <Activity className="w-5 h-5" />,
      status: "Standby",
    },
    {
      id: "cloud-sync",
      label: "Cloud Sync",
      description: "Automatically sync progress across devices",
      enabled: true,
      icon: <Wifi className="w-5 h-5" />,
      status: "Syncing",
    },
  ]);

  const handleToggle = (id: string) => {
    const updated = devices.map((d) =>
      d.id === id ? { ...d, enabled: !d.enabled } : d
    );
    setDevices(updated);
    onSettingChange?.(id, updated.find((d) => d.id === id)?.enabled || false);
  };

  const getStatusColor = (id: string) => {
    const device = devices.find((d) => d.id === id);
    if (!device) return "text-gray-400";
    if (device.status === "Connected" || device.status === "Syncing")
      return "text-emerald-400";
    return "text-amber-400";
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-cyan-400/20 transition-colors"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-cyan-500/20">
          <Activity className="w-5 h-5 text-cyan-300" />
        </div>
        <h3 className="text-lg font-semibold text-indigo-100">Devices & Sensors</h3>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-3"
      >
        {devices.map((device) => (
          <motion.div
            key={device.id}
            variants={itemVariants}
            className="p-4 rounded-lg bg-white/5 border border-white/5 hover:border-cyan-400/20 transition-colors group"
          >
            <div className="flex items-start gap-4">
              {/* Icon with status indicator */}
              <div className="relative shrink-0">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-300 group-hover:bg-cyan-500/20 transition-colors">
                  {device.icon}
                </div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{
                    duration: device.enabled ? 2 : 3,
                    repeat: Infinity,
                  }}
                  className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border border-white/30 ${
                    device.enabled ? "bg-emerald-400" : "bg-gray-500"
                  }`}
                />
              </div>

              {/* Label and description */}
              <div className="flex-1">
                <h4 className="text-sm font-medium text-indigo-100 group-hover:text-indigo-50 transition-colors">
                  {device.label}
                </h4>
                <p className="text-xs text-indigo-200/50 mb-2">
                  {device.description}
                </p>
                <div className="flex items-center gap-2">
                  <motion.span
                    animate={{
                      opacity: device.enabled ? [0.6, 1, 0.6] : 1,
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`text-xs font-medium ${getStatusColor(device.id)}`}
                  >
                    {device.status}
                  </motion.span>
                </div>
              </div>

              {/* Toggle switch */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleToggle(device.id)}
                className={`relative shrink-0 w-12 h-7 rounded-full border-2 transition-all ${
                  device.enabled
                    ? "border-cyan-400/50 bg-cyan-500/20"
                    : "border-white/10 bg-white/5"
                }`}
              >
                <motion.div
                  animate={{ x: device.enabled ? 20 : 2 }}
                  transition={{ duration: 0.2 }}
                  className={`absolute top-1 w-5 h-5 rounded-full transition-colors ${
                    device.enabled ? "bg-cyan-400" : "bg-white/40"
                  }`}
                />
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Connection info */}
      <motion.div
        className="mt-4 pt-4 border-t border-white/10 text-xs text-indigo-200/60 space-y-1"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <p>💡 Camera and microphone are used for real-time analysis</p>
        <p>🔒 All data is processed locally and encrypted</p>
      </motion.div>
    </motion.div>
  );
}
