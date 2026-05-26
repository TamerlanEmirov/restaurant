"use client";

import React, { useState } from "react";
import { Order, OrderStatus } from "@/types/order";
import { OrderCard } from "./OrderCard";
import { Loader2 } from "lucide-react";

interface OrderBoardProps {
  orders: Order[];
  onUpdateStatus: (id: string, nextStatus: OrderStatus) => Promise<boolean>;
  loading?: boolean;
}

// Kanban sütun strukturu nizamlaması
const COLUMNS: { id: OrderStatus; title: string; desc: string }[] = [
  { id: "pending", title: "YENİ SİFARİŞLƏR", desc: "MƏTBƏXƏ_GÖNDƏRİLƏNLƏR" },
  { id: "preparing", title: "HAZIRLANIR", desc: "OCAQDAVƏ_HAZIRLIQDA" },
  { id: "ready", title: "HAZIRDIR", desc: "SERVİSƏ_GÖZLƏYƏNLƏR" },
  { id: "served", title: "VERİLDİ", desc: "MASAYA_TƏHVİL_OLUNAN" },
];

export function OrderBoard({ orders, onUpdateStatus, loading }: OrderBoardProps) {
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Kliklənəndə statusu ardıcıllıqla avtomatik növbəti fazaya itələyən məntiq
  const handleQuickStatusAdvance = async (id: string, currentStatus: OrderStatus) => {
    let nextStatus: OrderStatus = currentStatus;
    if (currentStatus === "pending") nextStatus = "preparing";
    else if (currentStatus === "preparing") nextStatus = "ready";
    else if (currentStatus === "ready") nextStatus = "served";

    if (nextStatus !== currentStatus) {
      setUpdatingId(id);
      await onUpdateStatus(id, nextStatus);
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center font-mono text-xs text-muted-foreground bg-background">
        <Loader2 className="h-4 w-4 animate-spin mr-2" /> // KANBAN_YÜKLƏNİR...
      </div>
    );
  }

  return (
    <div className="space-y-4 font-mono">
      {/* GRID STRUKTURU */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
        {COLUMNS.map((col) => {
          // Sifarişləri aid olduqları sütunlara görə süzürük
          const columnOrders = orders.filter((order) => order.status === col.id);

          return (
            <div key={col.id} className="border border-zinc-200 bg-zinc-50/50 p-3 rounded-none flex flex-col min-h-[500px]">
              {/* SÜTUN BAŞLIĞI */}
              <div className="border-b border-zinc-300 pb-2 mb-3 flex justify-between items-baseline">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900">// {col.title}</h3>
                  <span className="text-[8px] text-muted-foreground tracking-tighter uppercase block mt-0.5">{col.desc}</span>
                </div>
                <span className="text-[10px] font-bold bg-zinc-200 text-zinc-800 px-1.5 font-mono">
                  {columnOrders.length}
                </span>
              </div>

              {/* SÜTUNUN DAXİLİNDƏKİ SİFARİŞ KARTLARI */}
              <div className="space-y-2.5 flex-1 overflow-y-auto max-h-[600px] pr-0.5">
                {columnOrders.length === 0 ? (
                  <div className="text-[10px] text-muted-foreground uppercase text-center py-8 border border-dashed border-zinc-200/60 bg-background/50">
                    Sifariş yoxdur
                  </div>
                ) : (
                  columnOrders.map((order) => (
                    <div key={order.id} className={updatingId === order.id ? "opacity-40 pointer-events-none" : ""}>
                      <OrderCard order={order} onStatusChange={handleQuickStatusAdvance} />
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}