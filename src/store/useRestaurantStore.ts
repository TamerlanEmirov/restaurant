import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { MenuItem, MenuCategory } from "@/types/menu";
import { Order, OrderStatus, OrderItem } from "@/types/order";
import { RestaurantTable, TableStatus } from "@/types/table";
import { menuStore, tablesStore } from "@/lib/data"; // İlkin datalarımız

interface RestaurantState {
  // 1. State (Məlumatlar)
  menu: MenuItem[];
  tables: RestaurantTable[];
  orders: Order[];

  // 2. Actions (Məlumatları dəyişdirən funksiyalar)
  // Menyu funksiyaları
  addMenuItem: (item: MenuItem) => void;
  updateMenuItem: (id: string, updatedItem: Partial<MenuItem>) => void;
  toggleItemAvailability: (id: string) => void;

  // Masa funksiyaları
  updateTableStatus: (id: string, status: TableStatus, currentOrderId?: string | null) => void;

  // Sifariş funksiyaları
  createOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  addItemsToOrder: (orderId: string, items: OrderItem[]) => void;
}

export const useRestaurantStore = create<RestaurantState>()(
  persist(
    (set) => ({
      // İlkin dataları verilənlər bazasından (data.ts) bura yükləyirik
      menu: menuStore,
      tables: tablesStore,
      orders: [],

      // --- Menyu Əməliyyatları ---
      addMenuItem: (item) =>
        set((state) => ({ menu: [item, ...state.menu] })),

      updateMenuItem: (id, updatedItem) =>
        set((state) => ({
          menu: state.menu.map((item) =>
            item.id === id ? { ...item, ...updatedItem } : item
          ),
        })),

      toggleItemAvailability: (id) =>
        set((state) => ({
          menu: state.menu.map((item) =>
            item.id === id ? { ...item, isAvailable: !item.isAvailable } : item
          ),
        })),

      // --- Masa Əməliyyatları ---
      updateTableStatus: (id, status, currentOrderId = null) =>
        set((state) => ({
          tables: state.tables.map((table) =>
            table.id === id ? { ...table, status, currentOrderId } : table
          ),
        })),

      // --- Sifariş Əməliyyatları ---
      createOrder: (order) =>
        set((state) => {
          // Sifariş yaradılanda həm də masanın statusunu "occupied" (dolu) edirik
          const updatedTables = state.tables.map((table) =>
            table.id === order.tableId
              ? { ...table, status: "occupied" as TableStatus, currentOrderId: order.id }
              : table
          );
          return {
            orders: [order, ...state.orders],
            tables: updatedTables,
          };
        }),

      updateOrderStatus: (id, status) =>
        set((state) => {
          const updatedOrders = state.orders.map((order) =>
            order.id === id ? { ...order, status, updatedAt: new Date().toISOString() } : order
          );

          // Əgər sifariş servis edildisə və ya ləğv edildisə, masanı boşaltmaq üçün hazırlıq görə bilərik
          const currentOrder = state.orders.find((o) => o.id === id);
          let updatedTables = state.tables;

          if (currentOrder && (status === "served" || status === "cancelled")) {
            updatedTables = state.tables.map((table) =>
              table.id === currentOrder.tableId
                ? { 
                    ...table, 
                    status: status === "served" ? "cleaning" as TableStatus : "available" as TableStatus, 
                    currentOrderId: null 
                  }
                : table
            );
          }

          return {
            orders: updatedOrders,
            tables: updatedTables,
          };
        }),

      addItemsToOrder: (orderId, newItems) =>
        set((state) => ({
          orders: state.orders.map((order) => {
            if (order.id !== orderId) return order;
            
            // Mövcud məhsulların üzərinə yenilərini gəlirik və ya miqdarını artırırıq
            const updatedItems = [...order.items];
            
            newItems.forEach((newItem) => {
              const existingItemIndex = updatedItems.findIndex(
                (item) => item.menuItemId === newItem.menuItemId
              );
              
              if (existingItemIndex > -1) {
                updatedItems[existingItemIndex].quantity += newItem.quantity;
              } else {
                updatedItems.push(newItem);
              }
            });

            const newTotal = updatedItems.reduce(
              (sum, item) => sum + item.unitPrice * item.quantity, 
              0
            );

            return {
              ...order,
              items: updatedItems,
              totalAmount: newTotal,
              updatedAt: new Date().toISOString(),
            };
          }),
        })),
    }),
    {
      name: "restaurant-storage", // Brauzerin localStorage-da bu adla yadda qalacaq
      storage: createJSONStorage(() => localStorage),
    }
  )
);