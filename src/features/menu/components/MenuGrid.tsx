"use client";

import { MenuCard } from "./MenuCard";
import { MenuItem } from "@/types/menu";
import { Loader2, SlidersHorizontal } from "lucide-react";

interface MenuGridProps {
  items: MenuItem[];
  isLoading: boolean;
  onEdit: (item: MenuItem) => void;
  onDelete: (id: string) => void;
}

export function MenuGrid({ items, isLoading, onEdit, onDelete }: MenuGridProps) {
  if (isLoading) {
    return (
      <div className="h-64 w-full flex flex-col items-center justify-center gap-2 text-muted-foreground font-mono">
        <Loader2 className="h-6 w-6 animate-spin text-foreground" />
        <span className="text-xs uppercase tracking-widest animate-pulse">Kataloq yüklənir...</span>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="border border-dashed border-border p-16 text-center text-muted-foreground bg-card font-mono">
        <SlidersHorizontal className="h-8 w-8 mx-auto mb-3 opacity-40 text-foreground" />
        <p className="text-xs uppercase tracking-wider">Axtarışa və ya filtrə uyğun yemək tapılmadı.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {items.map((item) => (
        <MenuCard
          key={item.id}
          item={item}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}