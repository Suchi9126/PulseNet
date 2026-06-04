export default function MiniMetrics() {
  const items = [
    { label: "Emotion", value: "Calm" },
    { label: "Noise", value: "Low" },
    { label: "Distance", value: "1.8m" },
    { label: "Focus", value: "82%" },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
          <div className="text-xs uppercase tracking-[0.25em] text-slate-400">{item.label}</div>
          <div className="mt-2 text-2xl font-semibold text-white">{item.value}</div>
        </div>
      ))}
    </div>
  );
}
