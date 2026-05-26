"use client";

import { useEffect, useState } from "react";
import { KitchenBoard } from "@/features/kitchen/components/KitchenBoard";
import { Order, OrderStatus } from "@/types/order";

export default function KitchenPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // Datanı çəkmə funksiyası
  const fetchKitchenOrders = async () => {
    try {
      const res = await fetch("/api/orders", { cache: "no-store" });
      const result = await res.json();
      if (result.success) {
        setOrders(result.data || []);
      }
    } catch (error) {
      console.error("Mətbəx datası yüklənərkən xəta:", error);
    } finally {
      setLoading(false);
    }
  };

  // Real-time Polling effekti (Hər 5 saniyədən bir mətbəxi təzələyir)
  useEffect(() => {
    fetchKitchenOrders();
    const interval = setInterval(fetchKitchenOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  // Status dəyişmə emalatı
  const handleUpdateStatus = async (id: string, nextStatus: OrderStatus): Promise<boolean> => {
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      
      if (res.ok) {
        // Dövləti (state) anında mutasiya et ki, aşpaz gözləməsin
        setOrders(prev => 
          prev.map(o => o.id === id ? { ...o, status: nextStatus, updatedAt: new Date().toISOString() } : o)
        );
        return true;
      }
      return false;
    } catch (error) {
      console.error("Status yenilənərkən xəta:", error);
      return false;
    }
  };

  return (
    <main className="p-6 space-y-6 max-w-7xl mx-auto font-mono">
      <div className="flex justify-between items-center border-b border-zinc-200 pb-4">
        <div>
          <h1 className="text-sm font-black uppercase tracking-widest">// REALTİME_MƏTBƏX_MONİTORU</h1>
          <p className="text-[10px] text-muted-foreground mt-0.5">Sifarişlər hər 5 saniyədən bir sinxronizasiya edilir.</p>
        </div>
      </div>

      <KitchenBoard 
        orders={orders} 
        loading={loading} 
        onUpdateStatus={handleUpdateStatus} 
      />
    </main>
  );
}