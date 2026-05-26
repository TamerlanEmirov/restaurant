"use client";

import { useState } from "react";
import { RestaurantTable, TableStatus } from "@/types/table";
import { TableCard } from "./TableCard";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface TableMapProps {
  tables: RestaurantTable[];
  onStatusChange: (id: string, status: TableStatus) => Promise<boolean>;
}

export function TableMap({ tables, onStatusChange }: TableMapProps) {
  const [selectedTable, setSelectedTable] = useState<RestaurantTable | null>(null);
  const [statusUpdating, setStatusUpdating] = useState(false);

  const handleStatusUpdate = async (newStatus: TableStatus) => {
    if (!selectedTable) return;
    setStatusUpdating(true);
    const success = await onStatusChange(selectedTable.id, newStatus);
    if (success) {
      setSelectedTable(null);
    }
    setStatusUpdating(false);
  };

  return (
    <div className="space-y-6">
      {/* MATRIX GRID PANEL */}
      <div className="grid grid-cols-4 gap-2.5 bg-secondary/5 p-2 border border-border">
        {tables.map((table) => (
          <TableCard 
            key={table.id} 
            table={table} 
            onSelect={setSelectedTable} 
          />
        ))}
      </div>

      {/* DIALOG IDARƏETMƏSİ */}
      <Dialog open={!!selectedTable} onOpenChange={(open) => !open && setSelectedTable(null)}>
        <DialogContent className="sm:max-w-[400px] rounded-none border border-border bg-background font-mono text-foreground p-6">
          <DialogHeader className="border-b border-border pb-4 mb-4">
            <DialogTitle className="text-xs font-bold uppercase tracking-widest text-left">
              // OPERASİYA: MASA {selectedTable?.number}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-2 border border-border p-3 bg-secondary/10">
              <div>
                <span className="text-muted-foreground text-[10px] block uppercase">STATUS:</span>
                <span className="font-bold uppercase tracking-wider">{selectedTable?.status}</span>
              </div>
              <div className="text-right">
                <span className="text-muted-foreground text-[10px] block uppercase">AKTİV SİFARİŞ:</span>
                <span className="font-bold uppercase">
                  {selectedTable?.currentOrderId ? `ID: ${selectedTable.currentOrderId}` : "YOXDU"}
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-muted-foreground uppercase block font-bold text-[9px] tracking-wider">// STATUSU_DƏYİŞDİR:</span>
              <div className="grid grid-cols-2 gap-1.5">
                {["available", "reserved", "cleaning", "occupied"].map((status) => (
                  <Button
                    key={status}
                    variant={status === "occupied" ? "default" : "outline"}
                    size="sm"
                    disabled={statusUpdating}
                    className={`rounded-none text-[10px] uppercase font-bold h-8 ${
                      status === "occupied" ? "bg-foreground text-background hover:bg-zinc-800" : ""
                    }`}
                    onClick={() => handleStatusUpdate(status as TableStatus)}
                  >
                    {status === "available" ? "Boş Variant" : status === "occupied" ? "Dolu İşarələ" : status}
                  </Button>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-4 mt-2">
              {selectedTable?.status === "available" ? (
                <Button
                  className="w-full rounded-none uppercase font-bold tracking-wider text-xs h-10 bg-foreground text-background hover:bg-zinc-800"
                  onClick={() => {
                    alert(`Masa ${selectedTable.number} üçün Sifariş Formu açılacaq.`);
                    setSelectedTable(null);
                  }}
                >
                  + Yeni Sifariş Yarat
                </Button>
              ) : (
                <Button
                  className="w-full rounded-none uppercase font-bold tracking-wider text-xs h-10 bg-zinc-900 text-background hover:bg-zinc-800"
                  onClick={() => {
                    alert(`Sifariş Detalları: ${selectedTable?.currentOrderId}`);
                    setSelectedTable(null);
                  }}
                >
                  Aktiv Sifarişi Gör
                </Button>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}