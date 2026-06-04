"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Brain, TrendingUp, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href: string;
}

const navItems: NavItem[] = [
  {
    id: "focus",
    label: "Live Focus",
    icon: <Eye className="w-5 h-5" />,
    href: "/focus",
  },
  {
    id: "understanding",
    label: "Understanding",
    icon: <Brain className="w-5 h-5" />,
    href: "/understanding",
  },
  {
    id: "insights",
    label: "Insights",
    icon: <TrendingUp className="w-5 h-5" />,
    href: "/insights",
  },
  {
    id: "settings",
    label: "Settings",
    icon: <Settings className="w-5 h-5" />,
    href: "/settings",
  },
];

/**
 * Individual dock navigation item
 * Expands label on hover with smooth animation
 */
function DockItem({
  item,
  isActive,
  isHovered,
  onHover,
}: {
  item: NavItem;
  isActive: boolean;
  isHovered: boolean;
  onHover: (id: string | null) => void;
}) {
  return (
    <motion.div
      onMouseEnter={() => onHover(item.id)}
      onMouseLeave={() => onHover(null)}
      className="relative"
    >
      <Link
        href={item.href}
        className={`relative flex items-center gap-2 px-3 py-2 rounded-xl transition-all ${
          isActive
            ? "bg-indigo-500/30 border border-indigo-400/50"
            : "hover:bg-white/5 border border-transparent"
        }`}
      >
        {/* Icon with glow when active */}
        <motion.div
          className={`flex-shrink-0 transition-colors ${
            isActive ? "text-indigo-300" : "text-indigo-200/60"
          }`}
          animate={{
            scale: isActive ? 1.1 : 1,
            textShadow: isActive ? "0 0 8px rgba(165, 142, 251, 0.6)" : "none",
          }}
          transition={{ duration: 0.2 }}
        >
          {item.icon}
        </motion.div>

        {/* Label - appears on hover or active */}
        <motion.span
          initial={{ opacity: 0, width: 0 }}
          animate={{
            opacity: isHovered || isActive ? 1 : 0,
            width: isHovered || isActive ? "auto" : 0,
          }}
          transition={{ duration: 0.2 }}
          className={`text-sm font-medium whitespace-nowrap overflow-hidden ${
            isActive ? "text-indigo-200" : "text-indigo-200/70"
          }`}
        >
          {item.label}
        </motion.span>
      </Link>

      {/* Active indicator line */}
      {isActive && (
        <motion.div
          layoutId="activeIndicator"
          className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-indigo-400 to-purple-400 rounded-full"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
    </motion.div>
  );
}

/**
 * Floating vertical dock navigation
 * Primary navigation for the dashboard with expandable items
 */
export function FloatingDock() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const pathname = usePathname();

  // Determine active item based on current route
  const activeId = navItems.find((item) => pathname.includes(item.id))?.id || "focus";

  return (
    <motion.nav
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.4 }}
      className="fixed left-6 top-1/2 -translate-y-1/2 z-30"
    >
      {/* Dock container with glass effect */}
      <motion.div
        className="flex flex-col gap-2 px-3 py-4 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl"
        whileHover={{ boxShadow: "0 0 32px rgba(99, 102, 241, 0.2)" }}
        transition={{ duration: 0.3 }}
      >
        {navItems.map((item) => (
          <DockItem
            key={item.id}
            item={item}
            isActive={activeId === item.id}
            isHovered={hoveredId === item.id}
            onHover={setHoveredId}
          />
        ))}
      </motion.div>

      {/* Decorative glow behind dock */}
      <div className="absolute -inset-8 bg-indigo-500/10 rounded-2xl blur-2xl -z-10" />
    </motion.nav>
  );
}
