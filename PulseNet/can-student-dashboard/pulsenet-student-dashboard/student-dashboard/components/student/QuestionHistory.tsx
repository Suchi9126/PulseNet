export default function QuestionHistory({
  questions,
  filter,
}: {
  questions: { text: string; time: string }[];
  filter: string;
}) {
  const filtered = questions.filter((q) => q.text.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Question History</div>
      <div className="mt-4 space-y-3 text-sm text-slate-200">
        {filtered.length ? filtered.map((q, i) => (
          <div key={i} className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">
            <div>{q.time} — {q.text}</div>
          </div>
        )) : <div>No matching questions.</div>}
      </div>
    </div>
  );
}
