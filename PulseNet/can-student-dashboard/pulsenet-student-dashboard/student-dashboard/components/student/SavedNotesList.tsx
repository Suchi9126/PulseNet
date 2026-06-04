"use client";

import EditableNoteCard from "@/components/student/EditableNoteCard";

export default function SavedNotesList({
  notes,
  onEdit,
  onDelete,
}: {
  notes: { title: string; body: string; time: string }[];
  onEdit?: (index: number, title: string, body: string) => void;
  onDelete?: (index: number) => void;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Recent Notes</div>
      <div className="mt-4 space-y-3">
        {notes.length ? notes.map((note, i) => (
          <EditableNoteCard
            key={i}
            note={note}
            onSave={(title, body) => onEdit?.(i, title, body)}
            onDelete={() => onDelete?.(i)}
          />
        )) : <div className="text-sm text-slate-300">No notes saved yet.</div>}
      </div>
    </div>
  );
}
