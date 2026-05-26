"use client";

import React from "react";
import { RestaurantTable, TableStatus } from "@/types/table";

interface TableCardProps {
  table: RestaurantTable;
  onSelect: (table: RestaurantTable) => void;
}

const getStatusStyles = (status: TableStatus) => {
  switch (status) {
    case "available":
      return "border-zinc-200 bg-background hover:bg-zinc-50 text-foreground";
    case "occupied":
      return "border-foreground bg-foreground text-background font-bold";
    case "reserved":
      return "border-zinc-800 bg-zinc-100 text-zinc-900 border-dashed";
    case "cleaning":
      return "border-zinc-400 bg-zinc-50 text-zinc-400 opacity-60";
    default:
      return "border-border";
  }
};

export const TableCard = React.memo(function TableCard({ table, onSelect }: TableCardProps) {
  // Grid mövqelərini buraya veririk
  const gridStyle = {
    gridRowStart: table.positionX + 1,
    gridColumnStart: table.positionY + 1,
  };

  return (
    <button
      style={gridStyle}
      onClick={() => onSelect(table)}
      className={`h-24 border p-2 flex flex-col justify-between text-left transition-all duration-100 rounded-none relative ${getStatusStyles(
        table.status
      )}`}
    >
      <div className="flex justify-between items-start w-full">
        <span className="text-xs font-bold">Masa {table.number}</span>
        <span className="text-[8px] opacity-40">[{table.positionX},{table.positionY}]</span>
      </div>

      <div className="flex justify-between items-end w-full">
        <span className="text-[9px] uppercase tracking-tighter font-bold">
          // {table.status}
        </span>
        <span className="text-[9px] opacity-70">PAX:{table.capacity}</span>
      </div>
    </button>
  );
});