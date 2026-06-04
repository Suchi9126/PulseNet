"use client"

import { AnimatePresence, motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import {
  Activity,
  BarChart3,
  Bell,
  Bookmark,
  Brain,
  Bot,
  Camera,
  ChevronRight,
  Flame,
  Gauge,
  Mic,
  MessageSquare,
  Palette,
  Repeat2,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  SlidersHorizontal,
  Trophy,
  UserRound,
  Volume2,
  Wind,
  Eye,
} from "lucide-react"
import { useState } from "react"

type TabKey = "live" | "understanding" | "insights" | "settings"

type TabItem = {
  id: TabKey
  label: string
  icon: LucideIcon
}

const tabs: TabItem[] = [
  { id: "live", label: "Live Focus", icon: Sparkles },
  { id: "understanding", label: "Understanding", icon: Brain },
  { id: "insights", label: "Insights", icon: BarChart3 },
  { id: "settings", label: "Settings / Profile", icon: Settings2 },
]

const liveMetrics = [
  { label: "Attention %", value: "92%", sub: "+8 this session", accent: "from-cyan-300/60 to-sky-400/20" },
  { label: "Emotion", value: "Calm", sub: "Stable focus", accent: "from-emerald-300/60 to-cyan-400/20" },
  { label: "Noise", value: "Low", sub: "31 dB", accent: "from-amber-300/60 to-orange-400/20" },
  { label: "Distance", value: "1.6 m", sub: "Desk-safe range", accent: "from-violet-300/60 to-fuchsia-400/20" },
]

const attentionTimeline = [34, 38, 40, 45, 53, 50, 61, 58, 67, 71, 76, 83, 78, 85, 89, 92]
const weeklyFocus = [48, 54, 51, 63, 59, 71, 78]
const moodTrend = [56, 60, 58, 64, 72, 68, 75]
const confusionTrend = [12, 18, 15, 28, 22, 30, 21]
const heatmap = [
  [1, 0, 1, 2, 1, 3, 2],
  [0, 1, 2, 1, 2, 2, 3],
  [1, 2, 1, 3, 4, 2, 1],
  [0, 1, 3, 2, 1, 2, 4],
  [1, 1, 2, 3, 2, 1, 2],
]

const quickFeedback = ["Didn't Understand", "Too Fast", "Need Example", "Repeat Concept"]

const savedNotes = [
  "Backpropagation feels clearer after the analogy about layered feedback.",
  "Ask for one slow replay before the exam revision block.",
  "Bookmark the vector intuition from today’s science session.",
]

const bookmarks = [
  "Chapter 4 summary: rotation + inertia",
  "Math proof walkthrough: one page note",
  "AI revision prompt: explain like I'm 15",
]

const achievements = [
  "5-day focus streak",
  "12 calm starts this week",
  "3 successful replays",
]

function SectionCard({
  title,
  eyebrow,
  description,
  children,
  className = "",
}: {
  title: string
  eyebrow?: string
  description?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={`glass-panel rounded-[28px] p-5 md:p-6 ${className}`}
    >
      <div className="relative z-10">
        {(eyebrow || description) && (
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              {eyebrow ? (
                <p className="text-[0.72rem] uppercase tracking-[0.4em] text-sky-200/70">{eyebrow}</p>
              ) : null}
              <h2 className="mt-2 text-lg font-semibold text-white md:text-xl">{title}</h2>
            </div>
            {description ? <p className="max-w-sm text-right text-sm text-slate-300/80">{description}</p> : null}
          </div>
        )}
        {children}
      </div>
    </motion.section>
  )
}

function MetricCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string
  value: string
  sub: string
  accent: string
}) {
  return (
    <div className="group glass-panel rounded-[22px] p-4 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(15,23,42,0.45)]">
      <div className={`mb-4 h-1.5 w-20 rounded-full bg-gradient-to-r ${accent} opacity-90`} />
      <p className="text-xs uppercase tracking-[0.34em] text-slate-300/70">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-4">
        <p className="text-2xl font-semibold text-white">{value}</p>
        <p className="text-sm text-emerald-200/90">{sub}</p>
      </div>
    </div>
  )
}

function MiniLineChart({
  values,
  stroke = "#7DD3FC",
  fill = "rgba(125, 211, 252, 0.16)",
  strokeWidth = 3,
}: {
  values: number[]
  stroke?: string
  fill?: string
  strokeWidth?: number
}) {
  const width = 720
  const height = 220
  const paddingX = 18
  const paddingY = 16
  const chartWidth = width - paddingX * 2
  const chartHeight = height - paddingY * 2

  const points = values
    .map((value, index) => {
      const x = paddingX + (chartWidth * index) / (values.length - 1)
      const y = height - paddingY - (chartHeight * value) / 100
      return { x, y }
    })

  const areaPath = [
    `M ${points[0].x} ${height - paddingY}`,
    ...points.map((point) => `L ${point.x} ${point.y}`),
    `L ${points[points.length - 1].x} ${height - paddingY}`,
    "Z",
  ].join(" ")

  const linePoints = points.map((point) => `${point.x},${point.y}`).join(" ")

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full">
      <defs>
        <linearGradient id="grid-fade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="rgba(226,232,240,0.2)" />
          <stop offset="100%" stopColor="rgba(226,232,240,0)" />
        </linearGradient>
        <linearGradient id="line-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={fill} />
          <stop offset="100%" stopColor="rgba(125, 211, 252, 0)" />
        </linearGradient>
      </defs>
      {[28, 56, 84, 112, 140, 168].map((line) => (
        <g key={line}>
          <line x1={paddingX} x2={width - paddingX} y1={line} y2={line} stroke="rgba(226,232,240,0.08)" strokeDasharray="4 8" />
        </g>
      ))}
      <path d={areaPath} fill="url(#line-fill)" />
      <polyline points={linePoints} fill="none" stroke={stroke} strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} />
      {points.map((point, index) => (
        <g key={index}>
          <circle cx={point.x} cy={point.y} r={4.5} fill="white" opacity="0.94" />
          <circle cx={point.x} cy={point.y} r={10} fill={stroke} opacity="0.12" />
        </g>
      ))}
      <rect x="0" y="0" width={width} height={height} fill="url(#grid-fade)" opacity="0.08" />
    </svg>
  )
}

function HeatmapGrid() {
  return (
    <div className="grid grid-cols-7 gap-2">
      {heatmap.flatMap((row, rowIndex) =>
        row.map((value, colIndex) => {
          const intensity = ["bg-white/4", "bg-sky-300/20", "bg-sky-300/35", "bg-cyan-300/55", "bg-cyan-200/80"][value]
          return (
            <div
              key={`${rowIndex}-${colIndex}`}
              className={`aspect-square rounded-[14px] border border-white/8 ${intensity} shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]`}
            />
          )
        }),
      )}
    </div>
  )
}

function DockButton({
  item,
  active,
  onClick,
}: {
  item: TabItem
  active: boolean
  onClick: () => void
}) {
  const Icon = item.icon
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={item.label}
      aria-pressed={active}
      className={`dock-item group relative flex h-14 w-14 items-center overflow-hidden rounded-[20px] border text-left backdrop-blur-xl ${
        active
          ? "w-52 border-cyan-200/35 bg-white/12 shadow-[0_0_0_1px_rgba(125,211,252,0.16),0_18px_50px_rgba(109,94,243,0.28)]"
          : "border-white/10 bg-white/6 hover:w-52 hover:border-white/20 hover:bg-white/10 hover:shadow-[0_18px_50px_rgba(15,23,42,0.35)]"
      }`}
    >
      {active ? <span className="absolute inset-0 bg-gradient-to-r from-cyan-300/14 via-transparent to-violet-300/14 blur-xl" /> : null}
      <span className={`relative ml-4 grid h-10 w-10 place-items-center rounded-[16px] ${active ? "bg-white/14 text-cyan-100" : "bg-white/8 text-slate-200"}`}>
        <Icon className="h-5 w-5" />
      </span>
      <span className="relative ml-3 flex min-w-0 flex-1 items-center pr-4 opacity-0 transition duration-300 group-hover:opacity-100">
        <span className="truncate text-sm font-medium text-white">{item.label}</span>
        <ChevronRight className="ml-auto h-4 w-4 text-slate-300/80" />
      </span>
    </button>
  )
}

function Orb() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[27rem] items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_35%,rgba(125,211,252,0.35),rgba(109,94,243,0.24)_24%,rgba(15,23,42,0)_68%)] blur-2xl anim-pulse-glow" />
      <div className="absolute inset-3 rounded-full border border-cyan-200/12 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.22),rgba(125,211,252,0.18)_22%,rgba(109,94,243,0.22)_52%,rgba(15,23,42,0.05)_78%)] anim-morph anim-breath shadow-[inset_0_1px_12px_rgba(255,255,255,0.08),0_0_48px_rgba(125,211,252,0.12)]" />
      <div className="absolute inset-10 rounded-full border border-white/8 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.26),rgba(255,255,255,0.02)_38%,rgba(109,94,243,0.12)_68%,rgba(15,23,42,0.06)_100%)] shadow-[inset_0_1px_20px_rgba(255,255,255,0.12)] anim-morph" />
      <div className="absolute inset-0 rounded-full border border-white/8 opacity-80 anim-rotate-slow">
        <div className="absolute left-1/2 top-[-1px] h-7 w-7 -translate-x-1/2 rounded-full bg-white/75 shadow-[0_0_30px_rgba(255,255,255,0.5)]" />
        <div className="absolute right-[-1px] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_18px_rgba(125,211,252,0.85)]" />
      </div>
      <div className="absolute inset-20 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(226,232,240,0.34),rgba(125,211,252,0.2)_28%,rgba(109,94,243,0.28)_54%,rgba(15,23,42,0.08)_75%)] shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_0_64px_rgba(125,211,252,0.16)] anim-breath" />
      <div className="absolute inset-[5.2rem] rounded-full border border-white/12 bg-white/6 backdrop-blur-md">
        <div className="absolute inset-5 rounded-full border border-white/10 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.35),rgba(125,211,252,0.22)_34%,rgba(109,94,243,0.22)_64%,rgba(15,23,42,0.12)_100%)] anim-pulse-glow" />
        <div className="absolute inset-[24%] rounded-full border border-cyan-200/18 bg-[radial-gradient(circle_at_35%_32%,rgba(255,255,255,0.84),rgba(125,211,252,0.18)_26%,rgba(109,94,243,0.08)_60%,transparent_100%)] shadow-[0_0_40px_rgba(255,255,255,0.18)]" />
        <div className="absolute inset-[14%] rounded-full border border-white/5 bg-[conic-gradient(from_90deg,rgba(125,211,252,0.45),rgba(109,94,243,0.35),rgba(253,186,116,0.2),rgba(125,211,252,0.45))] opacity-60 blur-sm anim-rotate-slow" />
      </div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs uppercase tracking-[0.32em] text-cyan-100/90 backdrop-blur-md">
        Focus orb online
      </div>
    </div>
  )
}

function CompanionFigure() {
  return (
    <div className="glass-panel relative overflow-hidden rounded-[30px] p-5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(125,211,252,0.2),transparent_28%),radial-gradient(circle_at_30%_70%,rgba(109,94,243,0.18),transparent_32%)]" />
      <div className="relative z-10">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.42em] text-sky-200/70">AI Companion</p>
            <h3 className="mt-2 text-lg font-semibold text-white">Soft guide, always nearby</h3>
          </div>
          <div className="rounded-full border border-emerald-200/20 bg-emerald-300/10 px-3 py-1 text-xs text-emerald-100">
            Connected
          </div>
        </div>
        <div className="relative mx-auto flex h-64 w-full items-center justify-center">
          <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(125,211,252,0.18),transparent_65%)] blur-2xl anim-pulse-glow" />
          <div className="absolute left-[20%] top-[18%] h-24 w-24 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.85),rgba(125,211,252,0.24)_35%,rgba(109,94,243,0.1)_68%,transparent_100%)] blur-[0.5px] anim-float" />
          <div className="absolute right-[18%] top-[30%] h-16 w-16 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.7),rgba(253,186,116,0.2)_42%,transparent_100%)] anim-float-slow" />
          <div className="absolute inset-x-[22%] bottom-[16%] h-24 rounded-[45%_55%_50%_50%/60%_60%_40%_40%] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.3),rgba(125,211,252,0.14)_45%,rgba(109,94,243,0.18)_100%)] shadow-[0_0_30px_rgba(125,211,252,0.12)] anim-morph" />
          <div className="absolute inset-x-[33%] bottom-[26%] h-16 rounded-[40%_40%_60%_60%] bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.34),rgba(15,23,42,0.1)_70%)] blur-[1px]" />
          <div className="absolute bottom-[24%] left-1/2 h-5 w-5 -translate-x-1/2 rounded-full bg-cyan-100 shadow-[0_0_20px_rgba(125,211,252,0.95)]" />
          <div className="absolute bottom-[18%] left-1/2 h-1 w-28 -translate-x-1/2 rounded-full bg-cyan-200/50 blur-md" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-[20px] border border-white/8 bg-white/6 p-4">
            <p className="text-xs uppercase tracking-[0.34em] text-slate-300/70">Live prompt</p>
            <p className="mt-2 text-sm text-slate-100/90">
              Your last replay was sharp. I can slow the next concept and add a visual analogy.
            </p>
          </div>
          <div className="rounded-[20px] border border-white/8 bg-white/6 p-4">
            <p className="text-xs uppercase tracking-[0.34em] text-slate-300/70">Next nudge</p>
            <p className="mt-2 text-sm text-slate-100/90">
              Ask for one example, then one question. That keeps recall steady without overload.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabKey>("live")

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(109,94,243,0.2),transparent_0_28%),radial-gradient(circle_at_75%_15%,rgba(125,211,252,0.16),transparent_0_22%),radial-gradient(circle_at_80%_82%,rgba(253,186,116,0.1),transparent_0_18%)]" />
      <div className="absolute left-[-8rem] top-20 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl anim-drift" />
      <div className="absolute right-[-6rem] top-1/2 h-80 w-80 rounded-full bg-cyan-300/12 blur-3xl anim-drift" />
      <div className="absolute bottom-[-8rem] left-1/3 h-80 w-80 rounded-full bg-amber-300/10 blur-3xl anim-drift" />

      <aside className="fixed left-4 top-1/2 z-40 -translate-y-1/2 max-md:bottom-4 max-md:left-1/2 max-md:top-auto max-md:-translate-x-1/2 max-md:translate-y-0">
        <div className="glass-panel flex flex-col gap-2 rounded-[26px] p-2 max-md:flex-row">
          {tabs.map((item) => (
            <DockButton key={item.id} item={item} active={activeTab === item.id} onClick={() => setActiveTab(item.id)} />
          ))}
        </div>
      </aside>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 pl-24 md:px-8 md:pl-28">
        <AnimatePresence mode="wait">
          {activeTab === "live" ? (
            <motion.div
              key="live"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              <section className="glass-panel relative overflow-hidden rounded-[32px] p-6 md:p-8">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(125,211,252,0.08),transparent_30%,rgba(109,94,243,0.08)_70%,transparent)]" />
                <div className="relative z-10 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-[0.72rem] uppercase tracking-[0.42em] text-sky-200/70">Live Focus</p>
                    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-5xl">
                      Ambient focus, emotionally aware, always in motion.
                    </h1>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300/85 md:text-base">
                      A calm student workspace that watches the room softly, keeps the attention orb breathing, and gives you a companion that never feels noisy.
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3 xl:max-w-xl">
                    <div className="rounded-[20px] border border-white/8 bg-white/6 px-4 py-3">
                      <p className="text-xs uppercase tracking-[0.34em] text-slate-300/70">Mode</p>
                      <p className="mt-2 text-sm font-medium text-white">Deep focus</p>
                    </div>
                    <div className="rounded-[20px] border border-white/8 bg-white/6 px-4 py-3">
                      <p className="text-xs uppercase tracking-[0.34em] text-slate-300/70">Session</p>
                      <p className="mt-2 text-sm font-medium text-white">38 min active</p>
                    </div>
                    <div className="rounded-[20px] border border-white/8 bg-white/6 px-4 py-3">
                      <p className="text-xs uppercase tracking-[0.34em] text-slate-300/70">Sensor sync</p>
                      <p className="mt-2 text-sm font-medium text-white">Healthy</p>
                    </div>
                  </div>
                </div>
              </section>

              <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                <section className="glass-panel rounded-[32px] p-5 md:p-6">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <p className="text-[0.72rem] uppercase tracking-[0.4em] text-sky-200/70">Attention Orb</p>
                      <h2 className="mt-2 text-xl font-semibold text-white md:text-2xl">Breathing focus center</h2>
                      <p className="mt-2 max-w-lg text-sm text-slate-300/80">
                        The orb pulses with your attention and keeps a gentle rhythm while the room stays quiet.
                      </p>
                    </div>
                    <div className="rounded-full border border-emerald-200/18 bg-emerald-300/10 px-4 py-2 text-xs text-emerald-100">
                      Emotion: steady calm
                    </div>
                  </div>

                  <div className="mt-5 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                    <div className="rounded-[28px] border border-white/8 bg-white/5 p-4 md:p-5">
                      <Orb />
                    </div>
                    <CompanionFigure />
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {liveMetrics.map((metric) => (
                      <MetricCard key={metric.label} {...metric} />
                    ))}
                  </div>
                </section>

                <section className="glass-panel rounded-[32px] p-5 md:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[0.72rem] uppercase tracking-[0.4em] text-sky-200/70">Attention Timeline</p>
                      <h2 className="mt-2 text-xl font-semibold text-white">Soft rise through the session</h2>
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-slate-200/80">
                      Live
                    </div>
                  </div>
                  <div className="mt-4 h-64">
                    <MiniLineChart values={attentionTimeline} />
                  </div>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-[20px] border border-white/8 bg-white/6 p-4">
                      <p className="text-xs uppercase tracking-[0.34em] text-slate-300/70">Attention rhythm</p>
                      <p className="mt-2 text-sm text-slate-100/90">
                        Highest lift happens after each micro-recap, especially when the assistant pauses before the next point.
                      </p>
                    </div>
                    <div className="rounded-[20px] border border-white/8 bg-white/6 p-4">
                      <p className="text-xs uppercase tracking-[0.34em] text-slate-300/70">Room state</p>
                      <p className="mt-2 text-sm text-slate-100/90">
                        Noise is low, posture is stable, and the desk distance remains in the ideal range.
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </motion.div>
          ) : null}

          {activeTab === "understanding" ? (
            <motion.div
              key="understanding"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              <section className="glass-panel rounded-[32px] p-6 md:p-8">
                <p className="text-[0.72rem] uppercase tracking-[0.42em] text-sky-200/70">Understanding</p>
                <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div className="max-w-2xl">
                    <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
                      Ask gently, get slower, clearer support.
                    </h1>
                    <p className="mt-3 text-sm leading-7 text-slate-300/85 md:text-base">
                      Use the assistant when a concept is moving too quickly. It will catch confusion, suggest examples, and keep your notes in one quiet place.
                    </p>
                  </div>
                  <div className="rounded-[22px] border border-cyan-200/16 bg-cyan-300/10 px-4 py-3 text-sm text-cyan-100">
                    Smart suggestion: break the topic into one definition, one example, one check question.
                  </div>
                </div>
              </section>

              <section className="glass-panel rounded-[32px] p-5 md:p-6">
                <div className="flex flex-wrap gap-3">
                  {quickFeedback.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-slate-100 transition hover:border-cyan-200/30 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(125,211,252,0.12)]"
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <div className="mt-5 grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
                  <div className="rounded-[28px] border border-white/8 bg-white/6 p-4 md:p-5">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[0.72rem] uppercase tracking-[0.4em] text-sky-200/70">Doubt Input</p>
                        <h2 className="mt-2 text-xl font-semibold text-white">Type, speak, or upload a screenshot</h2>
                      </div>
                      <div className="flex gap-2">
                        <button className="rounded-full border border-white/10 bg-white/6 p-2 text-slate-100 transition hover:bg-white/10">
                          <Mic className="h-4 w-4" />
                        </button>
                        <button className="rounded-full border border-white/10 bg-white/6 p-2 text-slate-100 transition hover:bg-white/10">
                          <Camera className="h-4 w-4" />
                        </button>
                        <button className="rounded-full border border-white/10 bg-white/6 p-2 text-slate-100 transition hover:bg-white/10">
                          <Bookmark className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <textarea
                      className="mt-4 min-h-36 w-full rounded-[24px] border border-white/10 bg-slate-950/30 p-4 text-sm text-slate-100 outline-none placeholder:text-slate-400/80 focus:border-cyan-200/30"
                      placeholder="What part felt confusing? Paste the question, record a voice note, or drop a screenshot here."
                    />
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-300/20 to-violet-300/20 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/12 transition hover:translate-y-[-1px] hover:shadow-[0_0_30px_rgba(125,211,252,0.16)]">
                        <Send className="h-4 w-4" />
                        Ask AI
                      </button>
                      <button className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-slate-100 transition hover:bg-white/10">
                        Save to notes
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <div className="rounded-[28px] border border-white/8 bg-white/6 p-4 md:p-5">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[0.72rem] uppercase tracking-[0.4em] text-sky-200/70">Anonymous Confusion</p>
                          <h3 className="mt-2 text-lg font-semibold text-white">Trends across the class</h3>
                        </div>
                        <Activity className="h-5 w-5 text-cyan-200/80" />
                      </div>
                      <div className="mt-5 space-y-3">
                        {confusionTrend.map((value, index) => (
                          <div key={index} className="grid grid-cols-[3.5rem_1fr_3rem] items-center gap-3">
                            <span className="text-xs text-slate-400">Q{index + 1}</span>
                            <div className="h-2 overflow-hidden rounded-full bg-white/8">
                              <div className="h-full rounded-full bg-gradient-to-r from-cyan-300/70 via-sky-300/60 to-violet-300/60" style={{ width: `${value * 3}%` }} />
                            </div>
                            <span className="text-right text-xs text-slate-300">{value}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-[28px] border border-white/8 bg-white/6 p-4 md:p-5">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[0.72rem] uppercase tracking-[0.4em] text-sky-200/70">Saved Notes</p>
                          <h3 className="mt-2 text-lg font-semibold text-white">Bookmarks and memory anchors</h3>
                        </div>
                        <Bookmark className="h-5 w-5 text-amber-200/80" />
                      </div>
                      <div className="mt-4 space-y-3">
                        {savedNotes.map((note) => (
                          <div key={note} className="rounded-[18px] border border-white/8 bg-slate-950/20 p-3 text-sm text-slate-200/90">
                            {note}
                          </div>
                        ))}
                        <div className="rounded-[18px] border border-white/8 bg-cyan-300/10 p-3 text-sm text-cyan-100">
                          Smart suggestion: try a one-line summary before moving to the next topic.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          ) : null}

          {activeTab === "insights" ? (
            <motion.div
              key="insights"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              <section className="glass-panel rounded-[32px] p-6 md:p-8">
                <p className="text-[0.72rem] uppercase tracking-[0.42em] text-sky-200/70">Insights</p>
                <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div className="max-w-2xl">
                    <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
                      Quiet analytics that feel like guidance, not surveillance.
                    </h1>
                    <p className="mt-3 text-sm leading-7 text-slate-300/85 md:text-base">
                      See your focus patterns, emotion shifts, and learning wins in a calm visual language that stays easy to read.
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="rounded-[18px] border border-white/8 bg-white/6 px-4 py-3">
                      <p className="text-xs uppercase tracking-[0.34em] text-slate-300/70">Focus streak</p>
                      <p className="mt-2 text-xl font-semibold text-white">12 days</p>
                    </div>
                    <div className="rounded-[18px] border border-white/8 bg-white/6 px-4 py-3">
                      <p className="text-xs uppercase tracking-[0.34em] text-slate-300/70">Stability</p>
                      <p className="mt-2 text-xl font-semibold text-white">87%</p>
                    </div>
                    <div className="rounded-[18px] border border-white/8 bg-white/6 px-4 py-3">
                      <p className="text-xs uppercase tracking-[0.34em] text-slate-300/70">Mood</p>
                      <p className="mt-2 text-xl font-semibold text-white">Balanced</p>
                    </div>
                  </div>
                </div>
              </section>

              <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                <SectionCard
                  title="Weekly Focus Overview"
                  eyebrow="Attention analytics"
                  description="Seven days of gentle lift, with the strongest climbs after short resets."
                >
                  <div className="h-64">
                    <MiniLineChart values={weeklyFocus} stroke="#67E8F9" fill="rgba(103, 232, 249, 0.2)" />
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {achievements.map((item) => (
                      <div key={item} className="rounded-[18px] border border-white/8 bg-white/6 p-3 text-sm text-slate-100">
                        {item}
                      </div>
                    ))}
                  </div>
                </SectionCard>

                <SectionCard
                  title="Mood and Emotion Trends"
                  eyebrow="Emotional rhythm"
                  description="Emotion stays calm and settles after each productive stretch."
                >
                  <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
                    <div className="rounded-[24px] border border-white/8 bg-white/6 p-4">
                      <div className="space-y-3">
                        {moodTrend.map((value, index) => (
                          <div key={index} className="flex items-center gap-3">
                            <span className="w-8 text-xs text-slate-400">D{index + 1}</span>
                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/8">
                              <div className="h-full rounded-full bg-gradient-to-r from-emerald-300/80 via-cyan-300/70 to-violet-300/70" style={{ width: `${value}%` }} />
                            </div>
                            <span className="w-8 text-right text-xs text-slate-300">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-[24px] border border-white/8 bg-white/6 p-4">
                      <p className="text-xs uppercase tracking-[0.34em] text-slate-300/70">AI learning summary</p>
                      <p className="mt-3 text-sm leading-7 text-slate-100/90">
                        You learn best with one short explanation, one visual cue, and one self-check. Breaks are most effective after 18 to 22 minutes.
                      </p>
                      <div className="mt-4 space-y-2 text-sm text-slate-200/90">
                        <div className="flex items-center justify-between rounded-full bg-slate-950/30 px-4 py-2">
                          <span>Recall boost after recap</span>
                          <span className="text-emerald-200">High</span>
                        </div>
                        <div className="flex items-center justify-between rounded-full bg-slate-950/30 px-4 py-2">
                          <span>Need for repetition</span>
                          <span className="text-amber-200">Medium</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </SectionCard>
              </div>

              <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
                <SectionCard
                  title="Focus Heatmap"
                  eyebrow="Consistency"
                  description="Midweek sessions were strongest and weekend evenings softened."
                >
                  <HeatmapGrid />
                  <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                    <span>Less</span>
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded bg-white/6" />
                      <span className="h-3 w-3 rounded bg-sky-300/20" />
                      <span className="h-3 w-3 rounded bg-sky-300/40" />
                      <span className="h-3 w-3 rounded bg-cyan-300/70" />
                    </div>
                    <span>More</span>
                  </div>
                </SectionCard>

                <SectionCard
                  title="Focus Streaks and Achievements"
                  eyebrow="Momentum"
                  description="Small wins stack into a steadier, more confident study rhythm."
                >
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-[24px] border border-white/8 bg-white/6 p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-[0.34em] text-slate-300/70">Streak</p>
                          <p className="mt-2 text-2xl font-semibold text-white">5 days</p>
                        </div>
                        <Flame className="h-6 w-6 text-amber-200" />
                      </div>
                      <p className="mt-3 text-sm text-slate-300/80">Most productive streak since launch week.</p>
                    </div>
                    <div className="rounded-[24px] border border-white/8 bg-white/6 p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-[0.34em] text-slate-300/70">Breaks</p>
                          <p className="mt-2 text-2xl font-semibold text-white">7</p>
                        </div>
                        <Trophy className="h-6 w-6 text-cyan-200" />
                      </div>
                      <p className="mt-3 text-sm text-slate-300/80">Break intervals stayed balanced and restorative.</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="rounded-[20px] border border-white/8 bg-slate-950/20 p-4 text-sm text-slate-200/90">
                      The assistant notices a lift in comprehension when you rest after the second mini-block.
                    </div>
                    <div className="rounded-[20px] border border-emerald-200/15 bg-emerald-300/10 p-4 text-sm text-emerald-100">
                      Suggested next study mode: 20 minutes focus, 4 minutes break, 1 example review.
                    </div>
                  </div>
                </SectionCard>
              </div>
            </motion.div>
          ) : null}

          {activeTab === "settings" ? (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              <section className="glass-panel rounded-[32px] p-6 md:p-8">
                <p className="text-[0.72rem] uppercase tracking-[0.42em] text-sky-200/70">Settings / Profile</p>
                <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div className="max-w-2xl">
                    <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
                      Minimal control surface, tuned for comfort.
                    </h1>
                    <p className="mt-3 text-sm leading-7 text-slate-300/85 md:text-base">
                      Personalize the ambient workspace without making it feel like a control room. Everything stays soft, clean, and quietly adjustable.
                    </p>
                  </div>
                  <div className="rounded-[22px] border border-white/8 bg-white/6 px-4 py-3 text-sm text-slate-100">
                    Profile sync active
                  </div>
                </div>
              </section>

              <div className="grid gap-6 xl:grid-cols-[0.88fr_1.12fr]">
                <SectionCard title="Profile" eyebrow="Your presence" description="A calm identity panel with just enough detail.">
                  <div className="flex items-center gap-4">
                    <div className="grid h-20 w-20 place-items-center rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.42),rgba(125,211,252,0.22)_45%,rgba(109,94,243,0.2)_100%)] text-2xl font-semibold text-white shadow-[0_0_30px_rgba(125,211,252,0.12)]">
                      SN
                    </div>
                    <div>
                      <p className="text-xl font-semibold text-white">Suchi N.</p>
                      <p className="mt-1 text-sm text-slate-300/80">Grade 11 • Focus mode enthusiast</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full border border-white/8 bg-white/6 px-3 py-1 text-xs text-slate-200">Calm profile</span>
                        <span className="rounded-full border border-white/8 bg-white/6 px-3 py-1 text-xs text-slate-200">Science + math</span>
                      </div>
                    </div>
                  </div>
                </SectionCard>

                <SectionCard title="Personalization" eyebrow="UI theme and sensors" description="Tune the workspace without overloading the page.">
                  <div className="grid gap-4">
                    <SettingRow icon={Palette} label="UI theme" value="Ambient AI Workspace" />
                    <SettingRow icon={Bell} label="Notifications" value="Calm reminders" />
                    <SettingRow icon={Camera} label="Camera sync" value="On" />
                    <SettingRow icon={Mic} label="Microphone sync" value="On" />
                    <SettingRow icon={ShieldCheck} label="Sensor sync" value="Healthy" />
                  </div>
                </SectionCard>
              </div>

              <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
                <SectionCard title="Sensitivity" eyebrow="Responsiveness" description="Keep detections gentle enough to avoid distraction.">
                  <div className="space-y-4">
                    <SliderRow label="Attention sensitivity" value="72%" />
                    <SliderRow label="Emotion sensitivity" value="64%" />
                    <SliderRow label="Noise sensitivity" value="58%" />
                  </div>
                </SectionCard>

                <SectionCard title="Reminders and Breaks" eyebrow="Recovery" description="Small pauses that preserve concentration.">
                  <div className="space-y-4">
                    <ToggleRow label="Focus reminders" value="Every 45 min" />
                    <ToggleRow label="Break intervals" value="20 / 4 cadence" />
                    <ToggleRow label="Stretch reminder" value="Enabled" />
                    <ToggleRow label="Voice prompts" value="Subtle" />
                  </div>
                </SectionCard>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </main>
  )
}

function SettingRow({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon
  label: string
  value: string
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[22px] border border-white/8 bg-white/6 px-4 py-3">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-[16px] bg-white/8 text-cyan-100">
          <Icon className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-medium text-white">{label}</p>
          <p className="text-xs text-slate-400">Soft tuned</p>
        </div>
      </div>
      <span className="text-sm text-slate-200">{value}</span>
    </div>
  )
}

function SliderRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-white/8 bg-white/6 p-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-white">{label}</p>
        <span className="text-sm text-cyan-100">{value}</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/8">
        <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300" style={{ width: value }} />
      </div>
    </div>
  )
}

function ToggleRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[22px] border border-white/8 bg-white/6 px-4 py-3">
      <p className="text-sm font-medium text-white">{label}</p>
      <span className="rounded-full border border-white/10 bg-slate-950/20 px-3 py-1 text-sm text-slate-200">{value}</span>
    </div>
  )
}
