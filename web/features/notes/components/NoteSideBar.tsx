"use client";

import { Plus, LayoutGrid, Menu } from "lucide-react";
import { Button } from "@/components/ui/button"; // Importing from global UI
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"; // Importing from global UI
import { cn } from "@/lib/utils";
import { ModeToggle } from "@/components/ModeToggle";

interface NoteSidebarProps {
  className?: string;
}

export function NoteSidebar({ className }: NoteSidebarProps) {
  return (
    <>
      {/* <div className="md:hidden"> */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 p-4">
          <SheetHeader className="mb-4 text-left">
            <SheetTitle>Navigation</SheetTitle>
          </SheetHeader>
          <SidebarContent />
        </SheetContent>
      </Sheet>
      {/* </div> */}
      {/* 
      <aside
        className={cn(
          "hidden w-72 border-r bg-background p-4 md:flex md:flex-col",
          className
        )}
      >
        <SidebarContent />
      </aside> */}
    </>
  );
}

const SidebarContent = () => (
  <div className="flex h-full flex-col gap-4">
    <div className="flex items-center justify-between px-2">
      <h1 className="text-xl font-bold tracking-tight">Noted.</h1>
    </div>

    <div className="px-2">
      <Button className="w-full justify-start gap-2">
        <Plus className="h-4 w-4" /> New Note
      </Button>
    </div>

    <div className="py-2">
      <h2 className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Menu
      </h2>
      <div className="space-y-1 px-2">
        <Button variant="ghost" className="w-full justify-start gap-2">
          <LayoutGrid className="h-4 w-4" /> All Notes
        </Button>
      </div>
    </div>

    <div className="mt-auto p-2">
      <div className="flex items-center justify-between rounded-lg border p-4 bg-card">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
            <span className="text-xs font-bold">JD</span>
          </div>
          <div className="text-sm">
            <p className="font-medium">User</p>
          </div>
        </div>
        <ModeToggle />
      </div>
    </div>
  </div>
);
