export default function FocusHeatmap() {
  const rows = Array.from({ length: 5 });
  const cells = Array.from({ length: 7 });

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Focus Heatmap</div>
      <div className="mt-5 grid gap-2">
        {rows.map((_, r) => (
          <div key={r} className="grid grid-cols-7 gap-2">
            {cells.map((_, c) => (
              <div
                key={c}
                className={`h-9 rounded-xl border border-white/5 ${
                  (r + c) % 3 === 0 ? "bg-cyan-300/50" : (r + c) % 3 === 1 ? "bg-teal-300/30" : "bg-slate-700/50"
                }`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
