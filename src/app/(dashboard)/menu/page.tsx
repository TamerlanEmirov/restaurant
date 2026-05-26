"use client";

import { useState, useCallback } from "react";
import { useMenuItems } from "@/features/menu/hooks/useMenuItems";
import { CategoryFilter } from "@/features/menu/components/CategoryFilter";
import { MenuGrid } from "@/features/menu/components/MenuGrid";
import { MenuForm } from "@/features/menu/components/MenuForm"; // Formu bura daxil etdik
import { MenuItem } from "@/types/menu";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MenuPage() {
  // Sənin mövcud hook çağırışın (Datanı anlıq yeniləmək üçün setMenuItems əlavə edirik)
  const {
    filteredItems,
    isLoading,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    handleDelete,
    setMenuItems, // Siyahının yuxarıdan manipulyasiyası üçün lazımdır
  } = useMenuItems();

  // Dialog-un açıq/qapalı olmasını və seçilən yeməyi tutan state-lər
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  // Yemək Əlavə Et düyməsinə basıldıqda
  const handleCreateOpen = () => {
    setSelectedItem(null);
    setIsFormOpen(true);
  };

  // Redaktə (Edit) düyməsinə basıldıqda (useCallback ilə optimizasiya qorunur)
  const handleEdit = useCallback((item: MenuItem) => {
    setSelectedItem(item);
    setIsFormOpen(true);
  }, []);

  // Form uğurla submit olunduqdan sonra işə düşən funksiya
  const handleFormSuccess = (savedItem: MenuItem, isEdit: boolean) => {
    if (isEdit) {
      // Redaktə: Siyahıdakı köhnə obyekti tapıb yenisi ilə əvəzləyirik
      setMenuItems((prev) =>
        prev.map((item) => (item.id === savedItem.id ? savedItem : item))
      );
    } else {
      // Yeni yemək: Massivin ən üstünə əlavə edirik
      setMenuItems((prev) => [savedItem, ...prev]);
    }
  };

  return (
    <div className="space-y-6 font-mono animate-in fade-in duration-200">
      
      {/* BAŞLIQ */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
        <div className="space-y-1">
          <div className="text-[10px] text-muted-foreground uppercase tracking-widest">// database_inventory</div>
          <h2 className="text-lg font-bold uppercase tracking-wider">Menyu İdarəetməsi</h2>
        </div>
        <Button 
          className="rounded-none font-bold text-xs tracking-wider uppercase bg-foreground text-background hover:bg-zinc-800 dark:hover:bg-zinc-200"
          onClick={handleCreateOpen} // Alert funksiyası real form açılışı ilə əvəz olundu
        >
          <Plus className="mr-2 h-4 w-4" /> YEMƏK ƏLAVƏ ET
        </Button>
      </div>

      {/* FILTER PANELİ */}
      <CategoryFilter
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      {/* GRID KANVASI */}
      <MenuGrid
        items={filteredItems}
        isLoading={isLoading}
        onEdit={handleEdit} // Sənin handleEdit funksiyan bura bağlanır
        onDelete={handleDelete}
      />

      {/* DİNAMİK CRUD FORMU (DIALOG WRAPPER) */}
      <MenuForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        editItem={selectedItem}
        onSuccess={handleFormSuccess}
      />

    </div>
  );
}