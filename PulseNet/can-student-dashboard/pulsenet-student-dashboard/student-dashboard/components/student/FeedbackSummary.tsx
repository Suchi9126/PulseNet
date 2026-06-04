export default function FeedbackSummary({ feedback }: { feedback: { type: string; time: string }[] }) {
  const counts = feedback.reduce<Record<string, number>>((acc, item) => {
    acc[item.type] = (acc[item.type] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Feedback Summary</div>
      <div className="mt-4 space-y-3 text-sm text-slate-200">
        {["Didn't Understand", "Too Fast", "Need Example", "Repeat Concept"].map((label) => (
          <div key={label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/25 px-4 py-3">
            <span>{label}</span>
            <span>{counts[label] || 0}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
