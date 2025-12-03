import React from "react";
import { Trash2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Note } from "../types";

interface NoteListProps {
  notes: Note[];
  onSelect: (note: Note) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
}

export function NoteList({ notes, onSelect, onDelete }: NoteListProps) {
  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] text-muted-foreground">
        <p>No notes found.</p>
        <Button variant="link" className="mt-2">
          Create one now
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {notes.map((note) => (
        <Card
          key={note.id}
          className="group relative flex flex-col justify-between transition-all hover:border-primary cursor-pointer h-[220px]"
          onClick={() => onSelect(note)}
        >
          <CardHeader className="p-4 pb-2">
            <CardTitle className="line-clamp-1 text-base">
              {note.title || "Untitled Note"}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 flex-1">
            <p className="text-sm text-muted-foreground line-clamp-5 whitespace-pre-wrap">
              {note.content}
            </p>
          </CardContent>
          <CardFooter className="p-4 pt-0 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              {new Date(note.updatedAt).toLocaleDateString()}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/10"
              onClick={(e) => onDelete(note.id, e)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
