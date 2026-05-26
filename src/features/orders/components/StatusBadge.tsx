"use client";

import React from "react";
import { OrderStatus } from "@/types/order";

interface StatusBadgeProps {
  status: OrderStatus;
}

export const StatusBadge = React.memo(function StatusBadge({ status }: StatusBadgeProps) {
  const getStatusConfig = (status: OrderStatus) => {
    switch (status) {
      case "pending":
        return { text: "Gözləyir", styles: "border-zinc-300 text-zinc-500 bg-zinc-50" };
      case "preparing":
        return { text: "Hazırlanır", styles: "border-amber-500 text-amber-700 bg-amber-50/50" };
      case "ready":
        return { text: "Hazırdır", styles: "border-green-600 text-green-700 bg-green-50" };
      case "served":
        return { text: "Verildi", styles: "border-foreground bg-foreground text-background font-bold" };
      case "cancelled":
        return { text: "Ləğv Edildi", styles: "border-red-400 text-red-500 line-through opacity-60" };
      default:
        return { text: status, styles: "border-border" };
    }
  };

  const config = getStatusConfig(status);

  return (
    <span className={`inline-block border rounded-none px-1.5 py-0.5 text-[9px] uppercase tracking-wider font-mono font-bold ${config.styles}`}>
      // {config.text}
    </span>
  );
});