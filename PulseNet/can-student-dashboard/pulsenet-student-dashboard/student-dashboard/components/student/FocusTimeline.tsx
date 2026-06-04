"use client";

import { useEffect, useRef, useState } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { t: "10", focus: 72 },
  { t: "11", focus: 76 },
  { t: "12", focus: 81 },
  { t: "13", focus: 79 },
  { t: "14", focus: 84 },
  { t: "15", focus: 82 },
];

export default function FocusTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setReady(el.clientWidth > 0 && el.clientHeight > 0));
    ro.observe(el);
    setReady(el.clientWidth > 0 && el.clientHeight > 0);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-300">Live Attention Timeline</div>
      <div ref={ref} className="h-[320px] w-full min-w-0 overflow-hidden rounded-2xl">
        {ready ? (
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={320}>
            <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <XAxis dataKey="t" stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" />
              <Tooltip />
              <Line type="monotone" dataKey="focus" stroke="#67E8F9" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        ) : null}
      </div>
    </div>
  );
}
