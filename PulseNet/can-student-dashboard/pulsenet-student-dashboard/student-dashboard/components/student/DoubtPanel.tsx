export default function DoubtPanel() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Doubt Input</div>
      <textarea
        className="mt-4 h-40 w-full rounded-2xl border border-white/10 bg-slate-950/30 p-4 text-white outline-none placeholder:text-slate-400"
        placeholder="Type your question, confusion, or request an example..."
      />
      <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-200">
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">Voice input</span>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">Attach screenshot</span>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">Anonymous send</span>
      </div>
    </div>
  );
}
