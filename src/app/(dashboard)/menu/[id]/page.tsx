"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { MenuItem } from "@/types/menu";
import { ArrowLeft, Clock, Layers, Loader2 } from "lucide-react";

export default function MenuItemDetailsPage() {
  const params = useParams();
  // Next.js-in bəzi versiyalarında params instansiyası fərqli davrandığı üçün zəmanətə alırıq
  const id = typeof params?.id === "string" ? params.id : Array.isArray(params?.id) ? params.id[0] : null;

  const [item, setItem] = useState<MenuItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMenu() {
      if (!id) return;
      try {
        const res = await fetch(`/api/menu`, {
          cache: "no-store", // Keşlənməni müştəri tərəfində də qadağan edirik
        });
        const result = await res.json();
        
        // Sənin API-ın birbaşa massiv (Array) qaytardığı üçün yoxlanışı buna uyğunlaşdırırıq:
        if (Array.isArray(result)) {
          const found = result.find((m: MenuItem) => String(m.id) === String(id));
          setItem(found || null);
        } else if (result && Array.isArray(result.data)) {
          // Əgər gələcəkdə obyektlə büksən, qırılmasın deyə fallback qoyuruq
          const found = result.data.find((m: MenuItem) => String(m.id) === String(id));
          setItem(found || null);
        }
      } catch (err) {
        console.error("Menyu elementi yüklənərkən xəta:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchMenu();
  }, [id]);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center font-mono text-xs text-zinc-500 bg-background">
        <Loader2 className="h-4 w-4 animate-spin mr-2" /> // MENYU_YÜKLƏNİR...
      </div>
    );
  }

  if (!item) {
    return (
      <div className="p-6 font-mono text-center space-y-4 h-96 flex flex-col items-center justify-center">
        <div className="text-xs uppercase text-destructive tracking-widest">// ELEMENT_TAPILMADI (ID: {id})</div>
        <Link href="/menu" className="inline-block border border-foreground px-4 py-2 text-xs font-bold uppercase hover:bg-foreground hover:text-background transition-all">
          Menyuya Qayıt
        </Link>
      </div>
    );
  }

  return (
    <main className="p-6 max-w-4xl mx-auto font-mono space-y-6">
      <Link href="/menu" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors uppercase">
        <ArrowLeft className="h-4 w-4" /> // Menyu_Siyahısına_Qayıt
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border border-zinc-200 p-6 bg-background">
        {/* SOL: MULTİMEDİA */}
        <div className="border border-zinc-200 bg-zinc-50 h-64 md:h-full min-h-[250px] relative overflow-hidden flex items-center justify-center">
          {item.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
          ) : (
            <span className="text-[10px] text-muted-foreground uppercase">[ ŞƏKİL_DAXİL_EDİLMƏYİB ]</span>
          )}
        </div>

        {/* SAĞ: DETALLAR */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="border-b border-zinc-200 pb-3">
              <span className="text-[9px] text-muted-foreground uppercase tracking-wider bg-zinc-100 px-1.5 py-0.5">KOD: #{item.id}</span>
              <h1 className="text-xl font-black uppercase mt-2 tracking-wide text-foreground">{item.name}</h1>
            </div>

            <div>
              <span className="text-[10px] text-zinc-400 font-bold block uppercase">// MƏHSUL_TƏSVİRİ</span>
              <p className="text-xs text-muted-foreground font-sans font-light leading-relaxed mt-1">
                {item.description || "Bu milli təam üçün hələ ətraflı təsvir mətni yazılmayıb."}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="border border-zinc-100 p-2 bg-zinc-50/50 flex items-center gap-2">
                <Layers className="h-3.5 w-3.5 text-zinc-400" /> 
                <span>KATEQORİYA: <b className="uppercase">{item.category}</b></span>
              </div>
              <div className="border border-zinc-100 p-2 bg-zinc-50/50 flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-zinc-400" /> 
                <span>MÜDDƏT: <b>{item.preparationTime} Req</b></span>
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-900 pt-4 flex justify-between items-baseline">
            <span className="text-xs font-bold uppercase text-muted-foreground">SATIŞ QİYMƏTİ:</span>
            <span className="text-2xl font-black text-foreground">{item.price.toFixed(2)} ₼</span>
          </div>
        </div>
      </div>
    </main>
  );
}