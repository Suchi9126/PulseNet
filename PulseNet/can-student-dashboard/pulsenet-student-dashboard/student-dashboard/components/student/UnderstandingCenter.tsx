export default function UnderstandingCenter() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Understanding Center</div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-left text-sm text-white">Didn't Understand</button>
        <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-left text-sm text-white">Too Fast</button>
        <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-left text-sm text-white">Need Example</button>
        <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-left text-sm text-white">Repeat Concept</button>
      </div>
    </div>
  );
}
