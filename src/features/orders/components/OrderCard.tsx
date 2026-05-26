"use client";

import React from "react";
import Link from "next/link";
import { Order, OrderStatus } from "@/types/order";
import { StatusBadge } from "./StatusBadge";
import { ChevronRight, Clock } from "lucide-react";

interface OrderCardProps {
  order: Order;
  onStatusChange: (id: string, currentStatus: OrderStatus) => void;
}

export const OrderCard = React.memo(function OrderCard({ order, onStatusChange }: OrderCardProps) {
  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString("az-AZ", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <Link 
      href={`/orders/${order.id}`}
      className="block border border-zinc-200 bg-background p-3 rounded-none shadow-none space-y-3 font-mono transition-all hover:border-foreground group relative"
    >
      {/* KARTIN BAŞLIĞI */}
      <div className="flex justify-between items-start border-b border-zinc-100 pb-2">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-tight">MASA {order.tableNumber}</h4>
          <span className="text-[9px] text-muted-foreground block font-mono">ID: #{order.id.slice(-6)}</span>
        </div>
        <StatusBadge status={order.status} />
      </div>

      {/* SİFARİŞ ELEMENTLƏRİ */}
      <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
        {order.items.map((item, idx) => (
          <div key={idx} className="text-[11px] flex justify-between text-foreground">
            <span className="font-medium truncate max-w-[150px]">{item.quantity} × {item.menuItemName}</span>
            <span className="text-muted-foreground">{(item.unitPrice * item.quantity).toFixed(2)} ₼</span>
          </div>
        ))}
      </div>

      {/* METADATA */}
      <div className="flex justify-between items-center border-t border-zinc-100 pt-2 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-0.5"><Clock className="h-3 w-3" /> {formatTime(order.createdAt)}</span>
        <span className="text-xs font-bold text-foreground">{order.totalAmount.toFixed(2)} AZN</span>
      </div>

      {/* STATUSU İTƏLƏMƏ DÜYMƏSİ */}
      {order.status !== "served" && order.status !== "cancelled" && (
        <button
          onClick={(e) => {
            e.preventDefault(); // Linkin işə düşməsini əngəlləyir ki, səhifə dəyişməsin
            e.stopPropagation();
            onStatusChange(order.id, order.status);
          }}
          className="absolute bottom-2 right-2 p-1 bg-zinc-50 border border-zinc-200 text-foreground hover:bg-foreground hover:text-background transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 rounded-none z-10"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      )}
    </Link>
  );
});