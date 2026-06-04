"use client";

import { useState } from "react";

export default function AnonymousQuestionBox({ onSubmitQuestion }: { onSubmitQuestion?: (text: string) => void }) {
  const [value, setValue] = useState("");

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Anonymous Question</div>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="mt-4 h-40 w-full rounded-2xl border border-white/10 bg-slate-950/30 p-4 text-white outline-none placeholder:text-slate-400"
        placeholder="Ask privately, attach a note, or request another example..."
      />
      <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-200">
        <button onClick={() => onSubmitQuestion?.(value)} className="rounded-full border border-white/10 bg-white/5 px-3 py-2">Anonymous send</button>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">Voice input</span>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">Attach screenshot</span>
      </div>
    </div>
  );
}
