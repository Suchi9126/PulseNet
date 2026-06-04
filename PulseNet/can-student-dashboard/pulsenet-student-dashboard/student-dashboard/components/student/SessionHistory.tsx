export default function SessionHistory() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Session History</div>
      <div className="mt-4 space-y-3 text-sm text-slate-200">
        <div className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">Today 6:30 PM - Focus: 82%</div>
        <div className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">Yesterday - Focus: 76%</div>
        <div className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">Mon - Focus: 79%</div>
      </div>
    </div>
  );
}
