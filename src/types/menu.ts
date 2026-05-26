export type MenuCategory = "appetizer" | "main" | "dessert" | "beverage" | "special";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  imageUrl: string | null;
  isAvailable: boolean;
  preparationTime: number; // dəqiqə ilə
  createdAt: string;
}