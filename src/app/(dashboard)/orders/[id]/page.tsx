"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Order } from "@/types/order";
import { StatusBadge } from "@/features/orders/components/StatusBadge";
import { ArrowLeft, Printer, Loader2 } from "lucide-react";

export default function OrderDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrder() {
      try {
        // data.ts-dən datanı çəkən API marşrutu
        const res = await fetch(`/api/orders`);
        const result = await res.json();
        if (result.success) {
          const found = result.data.find((o: Order) => o.id === id);
          setOrder(found || null);
        }
      } catch (err) {
        console.error("Sifariş yüklənərkən xəta", err);
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center font-mono text-xs text-zinc-500 bg-background">
        <Loader2 className="h-4 w-4 animate-spin mr-2" /> // SƏNƏD_YÜKLƏNİR...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="p-6 font-mono text-center space-y-4">
        <div className="text-xs uppercase text-red-500">// SİFARİŞ_TAPILMADI (ID: {id})</div>
        <Link href="/orders" className="inline-block border border-zinc-900 px-3 py-1.5 text-xs font-bold uppercase hover:bg-zinc-950 hover:text-white">Geriyə Dön</Link>
      </div>
    );
  }

  return (
    <main className="p-6 max-w-3xl mx-auto font-mono space-y-6">
      {/* NAVİQASİYA BAŞLIQ */}
      <div className="flex justify-between items-center border-b border-zinc-200 pb-4">
        <Link href="/orders" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors uppercase">
          <ArrowLeft className="h-4 w-4" /> // Lövhəyə_Qayıt
        </Link>
        <div className="text-right">
          <span className="text-[10px] text-muted-foreground block">SİSTƏM_SƏNƏDİ</span>
          <span className="text-xs font-bold text-zinc-400">ID: {order.id}</span>
        </div>
      </div>

      {/* METRİKLƏR PANERLİ */}
      <div className="border border-foreground bg-background p-6 space-y-6 shadow-none">
        <div className="flex justify-between items-start border-b border-dashed border-zinc-300 pb-4">
          <div>
            <h1 className="text-xl font-black uppercase tracking-tight">MASA {order.tableNumber}</h1>
            <p className="text-[10px] text-muted-foreground mt-0.5">Tarix: {new Date(order.createdAt).toLocaleString("az-AZ")}</p>
          </div>
          <StatusBadge status={order.status} />
        </div>

        {/* METADATA */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs bg-zinc-50 border border-zinc-200 p-4">
          <div>
            <span className="text-[9px] text-muted-foreground block uppercase">Masa İndeksi</span>
            <span className="font-bold block mt-0.5">{order.tableId}</span>
          </div>
          <div>
            <span className="text-[9px] text-muted-foreground block uppercase">Ofisiant Kodu</span>
            <span className="font-bold block mt-0.5">W-{order.staffId}</span>
          </div>
          <div>
            <span className="text-[9px] text-muted-foreground block uppercase">Son Yenilənmə</span>
            <span className="font-medium block mt-0.5">{new Date(order.updatedAt).toLocaleTimeString("az-AZ")}</span>
          </div>
        </div>

        {/* MƏTBƏX SİYAHISI */}
        <div className="space-y-2">
          <h3 className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase">// SİFARİŞ_MÜNDƏRİCATI</h3>
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-foreground text-[10px] uppercase text-muted-foreground">
                <th className="py-2 font-medium">Element</th>
                <th className="py-2 text-center font-medium">Say</th>
                <th className="py-2 text-right font-medium">Vahid Price</th>
                <th className="py-2 text-right font-medium">Cəmi</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, index) => (
                <tr key={index} className="border-b border-zinc-100 last:border-b-2 last:border-zinc-900">
                  <td className="py-3 font-medium">
                    <div>{item.menuItemName}</div>
                    {item.note && <span className="text-[10px] text-amber-600 block font-sans mt-0.5">* {item.note}</span>}
                  </td>
                  <td className="py-3 text-center">{item.quantity}</td>
                  <td className="py-3 text-right">{item.unitPrice.toFixed(2)} ₼</td>
                  <td className="py-3 text-right font-bold">{(item.unitPrice * item.quantity).toFixed(2)} ₼</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* TOTAL FOOTER */}
        <div className="flex flex-col items-end pt-2 space-y-1">
          <span className="text-[10px] text-muted-foreground uppercase">Ödəniləcək məbləğ</span>
          <div className="text-2xl font-black tracking-tighter text-foreground">{order.totalAmount.toFixed(2)} AZN</div>
        </div>
      </div>

      {/* PRINT ACTIONS */}
      <button 
        onClick={() => window.print()}
        className="w-full flex items-center justify-center gap-2 border border-foreground bg-foreground text-background text-xs py-3 font-bold hover:bg-zinc-800 transition-all rounded-none uppercase tracking-widest"
      >
        <Printer className="h-4 w-4" /> Faktura və Qəbz Çap Et (Print)
      </button>
    </main>
  );
}