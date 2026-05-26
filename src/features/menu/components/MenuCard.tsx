"use client";

import React from "react";
import Link from "next/link";
import { MenuItem } from "@/types/menu";
import { Edit2, Trash2, Clock } from "lucide-react";

interface MenuCardProps {
  item: MenuItem;
  onEdit: (item: MenuItem) => void;
  onDelete: (id: string) => void;
}

export const MenuCard = React.memo(function MenuCard({ item, onEdit, onDelete }: MenuCardProps) {
  return (
    <Link
      href={`/menu/${item.id}`}
      className="border border-border bg-card flex flex-col font-mono relative transition-all duration-200 hover:border-foreground/40 group block"
    >
      <div className="h-44 w-full bg-secondary/30 relative overflow-hidden border-b border-border">
        {item.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-[10px] text-muted-foreground uppercase tracking-widest bg-zinc-100 dark:bg-zinc-900">[ şəkil_yoxdur ]</div>
        )}
        <div className={`absolute top-2 right-2 text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 border ${item.isAvailable ? "bg-background text-foreground border-border" : "bg-destructive text-destructive-foreground border-destructive"}`}>
          {item.isAvailable ? "aktiv" : "tükənib"}
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-bold uppercase tracking-wide truncate max-w-[80%]">{item.name}</h3>
            <span className="text-sm font-black tracking-tight whitespace-nowrap">{item.price.toFixed(2)} ₼</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-dashed border-border/60">
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground"><Clock className="h-3 w-3" /> <span>{item.preparationTime} dəq</span></div>
          <div className="flex items-center gap-1">
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); onEdit(item); }}
              className="p-1.5 border border-border bg-background hover:bg-foreground hover:text-background transition-colors z-10"
            >
              <Edit2 className="h-3 w-3" />
            </button>
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); onDelete(item.id); }}
              className="p-1.5 border border-destructive bg-background text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors z-10"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
});