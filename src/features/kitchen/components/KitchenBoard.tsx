"use client";

import React from "react";
import { Order, OrderStatus } from "@/types/order";
import { KitchenCard } from "./KitchenCard";
import { Loader2 } from "lucide-react";

interface KitchenBoardProps {
  orders: Order[];
  loading: boolean;
  onUpdateStatus: (id: string, nextStatus: OrderStatus) => Promise<boolean>;
}

export function KitchenBoard({ orders, loading, onUpdateStatus }: KitchenBoardProps) {
  // Süzgəc: Yalnız mətbəxi maraqlandıran sifarişlər
  const pendingOrders = orders.filter(o => o.status === "pending");
  const preparingOrders = orders.filter(o => o.status === "preparing");

  if (loading) {
    return (
      <div className="h-96 flex items-center justify-center font-mono text-xs text-zinc-500">
        <Loader2 className="h-4 w-4 animate-spin mr-2" /> REALTİME_LENT_YÜKLƏNİR...
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 font-mono">
      
      {/* 1. GƏLƏN SİFARİŞLƏR (PENDING) */}
      <div className="space-y-4">
        <div className="flex justify-between items-center border-b border-foreground pb-2">
          <h2 className="text-xs font-black tracking-widest text-zinc-900 uppercase">
            // GƏLƏN_SİFARİŞLƏR ({pendingOrders.length})
          </h2>
          {pendingOrders.length > 0 && (
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          )}
        </div>
        
        {pendingOrders.length === 0 ? (
          <div className="border border-dashed border-zinc-200 p-8 text-center text-xs text-muted-foreground uppercase">
            Gözləyən sifariş yoxdur
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pendingOrders.map(order => (
              <KitchenCard key={order.id} order={order} onStatusChange={onUpdateStatus} />
            ))}
          </div>
        )}
      </div>

      {/* 2. HAZIRLANANLAR (PREPARING) */}
      <div className="space-y-4">
        <div className="flex justify-between items-center border-b border-amber-500 pb-2">
          <h2 className="text-xs font-black tracking-widest text-amber-600 uppercase">
            // OCAQDA_OLANLAR ({preparingOrders.length})
          </h2>
        </div>

        {preparingOrders.length === 0 ? (
          <div className="border border-dashed border-zinc-200 p-8 text-center text-xs text-muted-foreground uppercase">
            Hazırlanan yemək yoxdur
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {preparingOrders.map(order => (
              <KitchenCard key={order.id} order={order} onStatusChange={onUpdateStatus} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}