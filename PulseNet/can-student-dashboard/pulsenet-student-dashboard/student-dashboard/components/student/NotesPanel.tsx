"use client";

import { useState } from "react";

export default function NotesPanel({ onSave }: { onSave?: (title: string, body: string) => void }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Saved Notes & Bookmarks</div>
      <div className="mt-4 space-y-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3 text-white outline-none placeholder:text-slate-400"
          placeholder="Note title"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="h-28 w-full rounded-2xl border border-white/10 bg-slate-950/30 p-4 text-white outline-none placeholder:text-slate-400"
          placeholder="Write a quick note or bookmark detail..."
        />
        <button
          onClick={() => {
            if (!title.trim() || !body.trim()) return;
            onSave?.(title, body);
            setTitle("");
            setBody("");
          }}
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10"
        >
          Save note
        </button>
      </div>
    </div>
  );
}
