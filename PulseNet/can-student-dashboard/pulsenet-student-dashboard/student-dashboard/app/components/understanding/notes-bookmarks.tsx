"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookmarkIcon, Trash2, Tag } from "lucide-react";

interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  savedAt: string;
}

interface NotesBookmarksProps {
  notes?: Note[];
}

/**
 * Saved notes and bookmarks area with edit and delete capabilities
 */
export function NotesBookmarks({
  notes = [
    {
      id: "1",
      title: "Quadratic Formula",
      content: "Remember: x = (-b ± √(b²-4ac)) / 2a",
      tags: ["algebra", "formula"],
      savedAt: "Today, 2:30 PM",
    },
    {
      id: "2",
      title: "Factor by Grouping",
      content: "Step 1: Group terms in pairs\nStep 2: Factor out common factors",
      tags: ["algebra", "factoring"],
      savedAt: "Yesterday, 1:15 PM",
    },
    {
      id: "3",
      title: "Domain and Range",
      content: "Domain: Set of all possible x-values\nRange: Set of all possible y-values",
      tags: ["functions"],
      savedAt: "2 days ago",
    },
  ],
}: NotesBookmarksProps) {
  const [displayedNotes, setDisplayedNotes] = useState(notes);
  const [expandedNote, setExpandedNote] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    setDisplayedNotes(displayedNotes.filter((note) => note.id !== id));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="w-full"
    >
      <h3 className="text-lg font-semibold text-indigo-100 mb-4 flex items-center gap-2">
        <BookmarkIcon className="w-5 h-5" />
        Saved Notes & Bookmarks
      </h3>

      {displayedNotes.length === 0 ? (
        <motion.div
          className="p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <BookmarkIcon className="w-8 h-8 text-white/30 mx-auto mb-3" />
          <p className="text-white/40 text-sm">
            No notes yet. Save key concepts as you learn!
          </p>
        </motion.div>
      ) : (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence>
            {displayedNotes.map((note) => (
              <motion.div
                key={note.id}
                variants={itemVariants}
                exit={{ opacity: 0, scale: 0.8 }}
                layout
              >
                <motion.div
                  onClick={() =>
                    setExpandedNote(
                      expandedNote === note.id ? null : note.id
                    )
                  }
                  whileHover={{ y: -4 }}
                  className="p-4 rounded-xl backdrop-blur-sm bg-indigo-500/15 border border-indigo-400/30 hover:border-indigo-300/50 transition-colors cursor-pointer group"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h4 className="font-semibold text-indigo-100 text-sm flex-1">
                      {note.title}
                    </h4>
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(note.id);
                      }}
                      className="p-1.5 rounded-lg hover:bg-red-500/20 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4 text-red-300" />
                    </motion.button>
                  </div>

                  {/* Content preview / full */}
                  <AnimatePresence mode="wait">
                    {expandedNote === note.id ? (
                      <motion.p
                        key="expanded"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-xs text-indigo-200/80 whitespace-pre-wrap mb-3 leading-relaxed"
                      >
                        {note.content}
                      </motion.p>
                    ) : (
                      <motion.p
                        key="collapsed"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-xs text-indigo-200/60 line-clamp-2 mb-3"
                      >
                        {note.content}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {note.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="px-2 py-1 rounded-full text-xs bg-indigo-400/20 border border-indigo-300/30 text-indigo-200"
                      >
                        #{tag}
                      </motion.span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-indigo-200/40">
                      {note.savedAt}
                    </span>
                    <motion.span
                      animate={{
                        rotate: expandedNote === note.id ? 180 : 0,
                      }}
                      className="text-xs text-indigo-200/60"
                    >
                      ▼
                    </motion.span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </motion.div>
  );
}
