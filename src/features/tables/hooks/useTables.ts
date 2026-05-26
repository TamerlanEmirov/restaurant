"use client";

import { useState, useEffect, useCallback } from "react";
import { RestaurantTable, TableStatus } from "@/types/table";

export function useTables() {
  const [tables, setTables] = useState<RestaurantTable[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTables = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/tables");
      const result = await res.json();
      if (res.ok && result.data) {
        setTables(result.data);
      } else {
        setError(result.error || "Masalar yüklənərkən xəta baş verdi");
      }
    } catch (err) {
      setError("Serverlə əlaqə qurulmadı");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTables();
  }, []);

  // Performance üçün useCallback istifadə edirik
  const updateTableStatus = useCallback(async (id: string, newStatus: TableStatus) => {
    try {
      const res = await fetch(`/api/tables/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setTables((prev) =>
          prev.map((t) =>
            t.id === id
              ? {
                  ...t,
                  status: newStatus,
                  currentOrderId: (newStatus === "available" || newStatus === "cleaning") ? null : t.currentOrderId,
                }
              : t
          )
        );
        return true;
      }
      return false;
    } catch (err) {
      console.error("Status update failed:", err);
      return false;
    }
  }, []);

  return { tables, loading, error, updateTableStatus, refetch: fetchTables };
}