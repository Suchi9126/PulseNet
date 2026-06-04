export default function StudyRecommendations() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">AI Study Recommendations</div>
      <div className="mt-4 space-y-3 text-sm text-slate-200">
        <div className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">Use one example before moving on.</div>
        <div className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">Take a short reset after 20 minutes.</div>
        <div className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">Revisit the last concept with a summary note.</div>
      </div>
    </div>
  );
}
