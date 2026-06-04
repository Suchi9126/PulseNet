export default function MoodHistory({ moods }: { moods: string[] }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Mood History</div>
      <div className="mt-4 space-y-3 text-sm text-slate-200">
        {moods.map((mood, i) => (
          <div key={i} className="rounded-2xl border border-white/10 bg-slate-950/25 px-4 py-3">
            {mood}
          </div>
        ))}
      </div>
    </div>
  );
}
