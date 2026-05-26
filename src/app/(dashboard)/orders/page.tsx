"use client";

import { useOrders } from "@/features/orders/hooks/useOrders";
import { OrderBoard } from "@/features/orders/components/OrderBoard";
import { OrderStatus } from "@/types/order";

export default function OrdersPage() {
  const { orders, loading, refetch } = useOrders();

  // Status dəyişikliyini API ilə sinxronlaşdıran handler
  const handleUpdateOrderStatus = async (id: string, nextStatus: OrderStatus) => {
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      
      if (res.ok) {
        refetch(); // Sifariş siyahısını anlıq yeniləyirik
        return true;
      }
      return false;
    } catch (err) {
      console.error("Failed to patch order status", err);
      return false;
    }
  };

  return (
    <main className="p-6 space-y-6 max-w-7xl mx-auto font-mono">
      {/* SƏHİFƏ BAŞLIĞI */}
      <div className="flex justify-between items-center border-b border-border pb-4">
        <div>
          <h1 className="text-sm font-bold uppercase tracking-widest">// MƏTBƏX_VƏ_SERVİS_PANELİ</h1>
          <p className="text-[10px] text-muted-foreground mt-1">SİFARİŞLƏRİN CANLI İZLƏNİLMƏSİ VƏ KANBAN AXINI</p>
        </div>
        <button 
          onClick={() => refetch()}
          className="text-[10px] border border-zinc-200 px-2 py-1 uppercase font-bold hover:bg-zinc-50 transition-all rounded-none"
        >
          Yenilə // Sync
        </button>
      </div>

      {/* KANBAN BOARD */}
      <OrderBoard orders={orders} onUpdateStatus={handleUpdateOrderStatus} loading={loading} />
    </main>
  );
}