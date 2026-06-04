"use client";

import { useState } from "react";

export default function EditableNoteCard({
  note,
  onSave,
  onDelete,
}: {
  note: { title: string; body: string; time: string };
  onSave: (title: string, body: string) => void;
  onDelete: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [body, setBody] = useState(note.body);

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">
      {editing ? (
        <div className="space-y-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none"
          />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="h-24 w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none"
          />
          <div className="flex gap-2">
            <button
              onClick={() => {
                onSave(title, body);
                setEditing(false);
              }}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white"
            >
              Save
            </button>
            <button
              onClick={() => setEditing(false)}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="text-sm font-semibold text-white">{note.title}</div>
          <div className="mt-1 text-sm text-slate-300">{note.body}</div>
          <div className="mt-2 text-xs text-slate-400">{note.time}</div>
          <div className="mt-3 flex gap-2">
            <button onClick={() => setEditing(true)} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white">Edit</button>
            <button onClick={onDelete} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white">Delete</button>
          </div>
        </>
      )}
    </div>
  );
}
