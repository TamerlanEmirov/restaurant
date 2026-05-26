import { useState, useEffect, useMemo, useCallback } from "react";
import { MenuItem } from "@/types/menu";

export function useMenuItems() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const fetchMenu = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/menu");
      if (res.ok) {
        const data = await res.json();
        setMenuItems(data);
      }
    } catch (error) {
      console.error("Menyu yüklənərkən xəta:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const handleDelete = useCallback(async (id: string) => {
    if (!confirm("Bu yeməyi silmək istədiyinizə əminsiniz?")) return;

    // Optimistic UI Update
    setMenuItems((prev) => prev.filter((item) => item.id !== id));

    try {
      const res = await fetch(`/api/menu/${id}`, { method: "DELETE" });
      if (!res.ok) {
        fetchMenu(); // Xəta olarsa datanı geri qaytar
        alert("Silinmə zamanı xəta baş verdi.");
      }
    } catch (error) {
      fetchMenu();
    }
  }, []);

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [menuItems, searchQuery, activeCategory]);

  return {
    menuItems,
    filteredItems,
    isLoading,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    handleDelete,
    refreshMenu: fetchMenu,
    setMenuItems
  };
}