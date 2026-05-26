export interface DailySales {
  date: string; // ISO string (YYYY-MM-DD)
  revenue: number;
  orderCount: number;
  avgOrderValue: number;
}

export interface TopMenuItem {
  menuItemId: string;
  name: string;
  totalOrdered: number;
  revenue: number;
}