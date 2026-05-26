"use client";

import React, { useEffect, useState } from "react";
import { Order, OrderStatus } from "@/types/order";
import { Clock, CheckCircle2, Flame } from "lucide-react";

interface KitchenCardProps {
  order: Order;
  onStatusChange: (id: string, nextStatus: OrderStatus) => void;
}

export const KitchenCard = React.memo(function KitchenCard({ order, onStatusChange }: KitchenCardProps) {
  const [elapsedTime, setElapsedTime] = useState("");

  // Sifarişin verildiyi andan keçən dəqiqəni canlı hesablayan taymer
  useEffect(() => {
    const calculateElapsed = () => {
      const created = new Date(order.createdAt).getTime();
      const now = Date.now();
      const diffMs = now - created;
      const diffMins = Math.floor(diffMs / 1000 / 60);
      
      if (diffMins < 1) {
        setElapsedTime("İndi");
      } else {
        setElapsedTime(`${diffMins} dəq əvvəl`);
      }
    };

    calculateElapsed();
    const interval = setInterval(calculateElapsed, 30000); // Hər 30 saniyədən bir yenilə

    return () => clearInterval(interval);
  }, [order.createdAt]);

  const isPreparing = order.status === "preparing";

  return (
    <div className={`border p-4 rounded-none font-mono transition-all space-y-4 ${
      isPreparing 
        ? "border-amber-500 bg-amber-50/10 dark:bg-amber-950/10" 
        : "border-zinc-200 bg-background"
    }`}>
      {/* BAŞLIQ: MASA VƏ SÜRƏT */}
      <div className="flex justify-between items-start border-b border-zinc-100 pb-2">
        <div>
          <h4 className="text-xs font-black tracking-widest uppercase">MASA {order.tableNumber}</h4>
          <span className="text-[9px] text-muted-foreground block">ID: #{order.id.slice(-6)}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground">
          <Clock className="h-3 w-3" />
          <span>{elapsedTime}</span>
        </div>
      </div>

      {/* SİFARİŞİN İÇƏRİSİNDƏKİ YEMƏKLƏR */}
      <div className="space-y-2">
        {order.items.map((item, idx) => (
          <div key={idx} className="text-xs border-b border-zinc-50 pb-1.5 last:border-0 last:pb-0">
            <div className="flex justify-between items-baseline">
              <span className="font-bold text-sm tracking-tight text-foreground">
                {item.quantity} <span className="text-xs font-normal text-muted-foreground">x</span> {item.menuItemName}
              </span>
            </div>
            {item.note && (
              <span className="text-[10px] text-destructive bg-destructive/5 font-sans px-1.5 py-0.5 mt-1 block border border-dashed border-destructive/20 w-fit">
                MƏTBƏX QEYDİ: {item.note}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* AKSİYALAR - STATUSU DƏYİŞMƏ */}
      <div className="pt-2 border-t border-zinc-100">
        {!isPreparing ? (
          <button
            onClick={() => onStatusChange(order.id, "preparing")}
            className="w-full flex items-center justify-center gap-2 border border-zinc-900 bg-background text-foreground text-xs py-2 font-bold hover:bg-zinc-900 hover:text-background transition-all rounded-none tracking-widest"
          >
            <Flame className="h-3.5 w-3.5" /> HAZIRLANMAĞA BAŞLA
          </button>
        ) : (
          <button
            onClick={() => onStatusChange(order.id, "ready")}
            className="w-full flex items-center justify-center gap-2 bg-zinc-900 text-background text-xs py-2 font-bold hover:bg-zinc-800 transition-all rounded-none tracking-widest"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> HAZIRDIR (OFFISIANTA BİLDİR)
          </button>
        )}
      </div>
    </div>
  );
});