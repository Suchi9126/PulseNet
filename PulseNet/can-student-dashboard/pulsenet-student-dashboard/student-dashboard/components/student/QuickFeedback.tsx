"use client";

const items = ["Didn't Understand", "Too Fast", "Need Example", "Repeat Concept"] as const;

export default function QuickFeedback({ onPick }: { onPick?: (type: typeof items[number]) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {items.map((item) => (
        <button
          key={item}
          onClick={() => onPick?.(item)}
          className="group rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-left text-sm text-white backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/10 hover:shadow-[0_0_24px_rgba(125,211,252,0.12)]"
        >
          <div className="text-sm font-medium">{item}</div>
          <div className="mt-1 text-xs text-slate-300 group-hover:text-slate-200">Tap to send instant feedback</div>
        </button>
      ))}
    </div>
  );
}
