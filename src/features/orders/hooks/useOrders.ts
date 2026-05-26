"use client";

import { useState, useEffect, useCallback } from "react";
import { Order, OrderItem } from "@/types/order";

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      const result = await res.json();
      if (res.ok && result.data) setOrders(result.data);
    } catch (err) {
      console.error("Orders fetch failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const createOrder = useCallback(async (tableId: string, tableNumber: number, items: OrderItem[]) => {
    try {
      const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tableId, tableNumber, items, totalAmount }),
      });

      const result = await res.json();
      if (res.ok && result.success) {
        setOrders((prev) => [result.data, ...prev]);
        return { success: true, data: result.data };
      }
      return { success: false, error: result.error };
    } catch (err) {
      return { success: false, error: "Server xətası" };
    }
  }, []);

  return { orders, loading, createOrder, refetch: fetchOrders };
}