"use client";

import { useEffect, useState } from "react";

export default function BreakCountdown() {
  const [seconds, setSeconds] = useState(420);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const min = Math.floor(seconds / 60);
  const sec = String(seconds % 60).padStart(2, "0");

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Smart Break Countdown</div>
      <div className="mt-4 text-4xl font-semibold text-white">
        {min}:{sec}
      </div>
      <div className="mt-2 text-sm text-slate-300">Recommended reset before focus drops.</div>
      <button
        onClick={() => setSeconds(420)}
        className="mt-4 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10"
      >
        Reset Break Timer
      </button>
    </div>
  );
}
