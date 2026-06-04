export default function AchievementBadges({ badges }: { badges: string[] }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Achievement Badges</div>
      <div className="mt-4 flex flex-wrap gap-3">
        {badges.map((badge) => (
          <span key={badge} className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
            {badge}
          </span>
        ))}
      </div>
    </div>
  );
}
