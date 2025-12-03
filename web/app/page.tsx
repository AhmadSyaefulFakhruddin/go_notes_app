"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input"; // Global UI
import { Search } from "lucide-react";

// Feature Imports
import { Note } from "@/features/notes/types";
import { NoteSidebar } from "@/features/notes/components/NoteSideBar";
import { NoteList } from "@/features/notes/components/NoteList";
import { NoteEditor } from "@/features/NoteEditor";

export default function NoteApp() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [view, setView] = useState<"list" | "edit">("list");
  const [activeNote, setActiveNote] = useState<Note | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // ... (Keep existing Logic/UseEffects) ...
  // (Logic omitted for brevity, it remains exactly the same as previous step)

  const handleCreateNew = () => {
    setActiveNote(null);
    setView("edit");
  };

  return (
    <div className="flex h-screen w-full bg-background text-foreground">
      <main className="flex-1 flex flex-col h-full overflow-hidden w-full relative">
        <header className="flex h-16 items-center justify-between border-b bg-background px-6 sticky top-0 z-10">
          {/* Header content... */}
          <NoteSidebar />
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-8 bg-muted/20">
          {view === "list" ? (
            <NoteList
              notes={notes} // pass filtered notes here
              onSelect={(note) => {
                setActiveNote(note);
                setView("edit");
              }}
              onDelete={(id, e) => {
                /* Delete logic */
              }}
            />
          ) : (
            <NoteEditor
              initialData={activeNote}
              onSave={(title, content) => {
                /* Save logic */
              }}
              onCancel={() => setView("list")}
            />
          )}
        </div>
      </main>
    </div>
  );
}
