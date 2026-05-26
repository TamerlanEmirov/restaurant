export type TableStatus = "available" | "occupied" | "reserved" | "cleaning";

export interface RestaurantTable {
  id: string;
  number: number;
  capacity: number;
  status: TableStatus;
  currentOrderId: string | null;
  positionX: number; // vizual yerləşmə (grid x)
  positionY: number; // vizual yerləşmə (grid y)
}