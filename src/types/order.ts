export type OrderStatus = "pending" | "preparing" | "ready" | "served" | "cancelled";

export interface OrderItem {
  menuItemId: string;
  menuItemName: string;
  quantity: number;
  unitPrice: number;
  note: string | null;
}

export interface Order {
  id: string;
  tableId: string;
  tableNumber: number;
  items: OrderItem[];
  status: OrderStatus;
  totalAmount: number;
  staffId: string;
  createdAt: string;
  updatedAt: string;
}