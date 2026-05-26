import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MenuItem } from "@/types/menu";
import { useEffect, useState } from "react";
import { menuItemSchema } from "@/lib/validators";
import { z } from "zod";

type MenuFormValues = {
  name: string;
  description: string;
  price: number;
  category: "appetizer" | "main" | "dessert" | "beverage" | "special";
  imageUrl: string | null;
  isAvailable: boolean;
  preparationTime: number;
};

interface UseMenuFormProps {
  editItem: MenuItem | null;
  onSuccess: (item: MenuItem, isEdit: boolean) => void;
  onClose: () => void;
}

export function useMenuForm({ editItem, onSuccess, onClose }: UseMenuFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<MenuFormValues>({
    resolver: zodResolver(menuItemSchema) as any,
    defaultValues: {
      name: "",
      description: "",
      price: undefined as unknown as number,
      category: "main",
      imageUrl: null,
      isAvailable: true,
      preparationTime: 15,
    },
  });

  useEffect(() => {
    if (editItem) {
      form.reset({
        name: editItem.name,
        description: editItem.description || "",
        price: editItem.price,
        category: editItem.category,
        imageUrl: editItem.imageUrl ?? null,
        isAvailable: editItem.isAvailable ?? true,
        preparationTime: editItem.preparationTime,
      });
    } else {
      form.reset({
        name: "",
        description: "",
        price: undefined as unknown as number,
        category: "main",
        imageUrl: null,
        isAvailable: true,
        preparationTime: 15,
      });
    }
  }, [editItem, form]);

  const onSubmit = async (values: MenuFormValues) => {
    setIsSubmitting(true);
    try {
      const url = editItem ? `/api/menu/${editItem.id}` : "/api/menu";
      const method = editItem ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (res.ok) {
        const data = await res.json();
        onSuccess(data.data ?? data, !!editItem);
        onClose();
      } else {
        alert("Məlumatı yadda saxlayarkən xəta baş verdi.");
      }
    } catch (error) {
      console.error("Form submit error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit as any),
    isSubmitting,
    imageUrlWatch: form.watch("imageUrl"),
  };
}