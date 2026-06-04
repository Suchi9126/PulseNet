export default function EmotionTrends() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Emotion Distribution</div>
      <div className="mt-4 space-y-3 text-sm text-slate-200">
        <div>Calm: 52%</div>
        <div>Focused: 31%</div>
        <div>Confused: 10%</div>
        <div>Drowsy: 7%</div>
      </div>
    </div>
  );
}
