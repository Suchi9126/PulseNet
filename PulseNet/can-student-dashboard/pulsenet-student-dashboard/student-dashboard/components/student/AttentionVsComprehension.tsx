export default function AttentionVsComprehension() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Attention vs Comprehension</div>
      <div className="mt-4 space-y-3 text-sm text-slate-200">
        <div>Attention: 82%</div>
        <div>Comprehension: 74%</div>
        <div className="text-slate-400">A small gap suggests the topic needs one more example.</div>
      </div>
    </div>
  );
}
