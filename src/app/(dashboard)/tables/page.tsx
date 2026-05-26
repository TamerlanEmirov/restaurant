"use client";

import { TableMap } from "@/features/tables/components/TableMap";
import { useTables } from "@/features/tables/hooks/useTables";
import { Loader2 } from "lucide-react";

export default function TablesPage() {
  const { tables, loading, error, updateTableStatus } = useTables();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center font-mono text-xs text-muted-foreground bg-background">
        <Loader2 className="h-4 w-4 animate-spin mr-2" /> // SİSTEM_YÜKLƏNİR...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 font-mono text-xs text-destructive">
        // XƏTA: {error}
      </div>
    );
  }

  return (
    <main className="p-6 space-y-6 max-w-7xl mx-auto font-mono">
      {/* SƏHİFƏ BAŞLIĞI */}
      <div className="flex justify-between items-center border-b border-border pb-4">
        <div>
          <h1 className="text-sm font-bold uppercase tracking-widest">// REZERVASİYA_VƏ_MASALAR</h1>
          <p className="text-[10px] text-muted-foreground mt-1">MASA STATUSLARININ VƏ AKTİV SEANSLARIN CANLI MATRİSİ</p>
        </div>
        <div className="text-right text-[10px] text-muted-foreground">
          SİSTEM_STATUSU: <span className="text-green-600 font-bold">ONLINE</span>
        </div>
      </div>

      {/* MASA PLANI KOMPONENTİ */}
      <TableMap tables={tables} onStatusChange={updateTableStatus} />
    </main>
  );
}