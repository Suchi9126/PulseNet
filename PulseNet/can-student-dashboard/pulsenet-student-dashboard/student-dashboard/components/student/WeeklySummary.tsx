export default function WeeklySummary({
  summary,
}: {
  summary: { focusLabel: string; recommendation: string; feedbackCount: number; questionCount: number; noteCount: number; attention: number };
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Weekly Summary</div>
      <div className="mt-4 space-y-3 text-sm text-slate-200">
        <div>{summary.focusLabel}</div>
        <div>Attention: {summary.attention}%</div>
        <div>Feedback items: {summary.feedbackCount}</div>
        <div>Questions: {summary.questionCount}</div>
        <div>Notes: {summary.noteCount}</div>
        <div className="text-slate-300">{summary.recommendation}</div>
      </div>
    </div>
  );
}
