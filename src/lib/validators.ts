import { z } from "zod";

export const menuItemSchema = z.object({
  name: z.string().min(2, "Ad ən azı 2 simvoldan ibarət olmalıdır").max(100),
  description: z.string().max(500, "Təsvir 500 simvoldan çox ola bilməz"),
  price: z.number().positive("Qiymət müsbət ədəd olmalıdır").max(9999),
  category: z.enum(["appetizer", "main", "dessert", "beverage", "special"]),
 imageUrl: z.string().nullable().optional().transform(val => val === "" ? null : val ?? null),
  isAvailable: z.boolean(),
  preparationTime: z.number().int().min(1).max(120),
});

export const orderSchema = z.object({
  tableId: z.string().uuid("Düzgün masa ID-si seçilməyib"),
  items: z.array(
    z.object({
      menuItemId: z.string().uuid("Düzgün yemək ID-si deyil"),
      quantity: z.number().int().min(1, "Ən azı 1 ədəd").max(20, "Maksimum 20 ədəd"),
      note: z.string().max(200).nullable(),
    })
  ).min(1, "Sifarişə ən azı bir yemək əlavə edilməlidir"),
});

export const tableStatusSchema = z.object({
  status: z.enum(["available", "occupied", "reserved", "cleaning"]),
});

export type MenuItemFormData = z.infer<typeof menuItemSchema>;
export type OrderFormData = z.infer<typeof orderSchema>;