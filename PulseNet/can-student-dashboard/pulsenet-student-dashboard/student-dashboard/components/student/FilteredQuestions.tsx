export default function FilteredQuestions({
  questions,
  filter,
}: {
  questions: { text: string; time: string }[];
  filter: string;
}) {
  const filtered = questions.filter((q) => q.text.toLowerCase().includes(filter.toLowerCase()));

  const tagFor = (text: string) => {
    const value = text.toLowerCase();
    if (value.includes("why") || value.includes("how")) return "Curious";
    if (value.includes("repeat") || value.includes("again")) return "Needs Repeat";
    if (value.includes("example")) return "Example Needed";
    if (value.includes("too fast")) return "Speed Issue";
    return "General";
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Filtered Questions</div>
      <div className="mt-4 space-y-3 text-sm text-slate-200">
        {filtered.length ? filtered.map((q, i) => (
          <div key={i} className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>{q.time} — {q.text}</div>
              <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">
                {tagFor(q.text)}
              </span>
            </div>
          </div>
        )) : <div>No matching questions.</div>}
      </div>
    </div>
  );
}
