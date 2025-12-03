"use client";

import { useState } from "react";
import { Save, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Note } from "./notes/types";

interface NoteEditorProps {
  initialData: Note | null;
  onSave: (title: string, content: string) => void;
  onCancel: () => void;
}

export function NoteEditor({ initialData, onSave, onCancel }: NoteEditorProps) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [content, setContent] = useState(initialData?.content || "");

  const handleSubmit = () => {
    if (!title.trim() && !content.trim()) return;
    onSave(title, content);
  };

  return (
    <div className="mx-auto max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6 flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={onCancel}
          className="gap-2 pl-0 text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" /> Back
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="gap-2">
            <Save className="h-4 w-4" /> Save
          </Button>
        </div>
      </div>

      <Card className="min-h-[70vh] p-6 shadow-sm">
        <Input
          placeholder="Note Title"
          className="mb-4 border-none px-0 text-4xl font-bold shadow-none focus-visible:ring-0 placeholder:text-muted-foreground/50"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <div className="h-px w-full bg-border mb-6" />
        <Textarea
          placeholder="Start typing your thoughts..."
          className="min-h-[500px] w-full resize-none border-none px-0 text-lg shadow-none focus-visible:ring-0 placeholder:text-muted-foreground/50"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </Card>
    </div>
  );
}
