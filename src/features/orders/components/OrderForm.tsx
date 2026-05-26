"use client";

import { useState } from "react";
import { MenuItem } from "@/types/menu";
import { OrderItem } from "@/types/order";
import { menuStore } from "@/lib/data"; 
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Minus, Loader2 } from "lucide-react";

interface OrderFormProps {
  tableId: string;
  tableNumber: number;
  onSuccess: (tableId: string, tableNumber: number, items: OrderItem[]) => Promise<{ success: boolean; error?: string }>;
  onCancel: () => void;
}

export function OrderForm({ tableId, tableNumber, onSuccess, onCancel }: OrderFormProps) {
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("main");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredMenu = menuStore.filter((item) => item.category === selectedCategory);

  const addToCart = (item: MenuItem) => {
    if (!item.isAvailable) return;
    
    setCart((prev) => {
      const existing = prev.find((i) => i.menuItemId === item.id);
      if (existing) {
        return prev.map((i) =>
          i.menuItemId === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev, 
        { 
          menuItemId: item.id, 
          menuItemName: item.name, // Sənin strukturuna uyğunlaşdırıldı
          unitPrice: item.price,   // Sənin strukturuna uyğunlaşdırıldı
          quantity: 1, 
          note: null 
        }
      ];
    });
  };

  const removeFromCart = (menuItemId: string) => {
    setCart((prev) =>
      prev
        .map((item) => (item.menuItemId === menuItemId ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const updateNote = (menuItemId: string, noteText: string) => {
    setCart((prev) =>
      prev.map((item) => 
        item.menuItemId === menuItemId ? { ...item, note: noteText || null } : item
      )
    );
  };

  // Sənin unitPrice və quantity tiplərinə görə hesablanma
  const totalAmount = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  const handleSubmit = async () => {
    if (cart.length === 0) return;
    setIsSubmitting(true);
    const result = await onSuccess(tableId, tableNumber, cart);
    setIsSubmitting(false);
    if (result.success) {
      setCart([]);
    } else {
      alert(`Xəta: ${result.error}`);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono text-foreground p-2">
      {/* SOL PANEL */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex gap-1 border-b border-border pb-2 overflow-x-auto text-[10px] tracking-wider font-bold">
          {["main", "appetizer", "dessert", "beverage"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 uppercase rounded-none transition-all ${
                selectedCategory === cat ? "bg-foreground text-background" : "border border-zinc-200 hover:bg-zinc-50"
              }`}
            >
              {cat === "main" ? "Əsas Yeməklər" : cat === "appetizer" ? "Qəlyanaltılar" : cat === "dessert" ? "Şirniyyatlar" : "İçkilər"}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[500px] overflow-y-auto pr-1">
          {filteredMenu.map((item) => (
            <div
              key={item.id}
              onClick={() => item.isAvailable && addToCart(item)}
              className={`border p-3 flex flex-col justify-between transition-all rounded-none cursor-pointer ${
                item.isAvailable ? "border-zinc-200 hover:border-foreground" : "border-zinc-100 opacity-40 cursor-not-allowed"
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xs font-bold uppercase">{item.name}</h4>
                  <p className="text-[10px] text-muted-foreground line-clamp-2 mt-0.5">{item.description}</p>
                </div>
                <span className="text-xs font-bold ml-2">{item.price.toFixed(2)} AZN</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SAĞ PANEL */}
      <div className="lg:col-span-5 border border-foreground bg-zinc-50 p-4 flex flex-col justify-between rounded-none min-h-[450px]">
        <div className="space-y-4 flex-1 flex flex-col overflow-hidden">
          <div className="border-b border-zinc-300 pb-2 flex justify-between items-center">
            <h3 className="text-xs font-bold uppercase tracking-widest">// SƏBƏT: MASA {tableNumber}</h3>
          </div>

          {cart.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-[10px] text-muted-foreground uppercase text-center">
              Səbət boşdur.
            </div>
          ) : (
            <div className="space-y-3 flex-1 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.menuItemId} className="border-b border-zinc-200 pb-3 space-y-2">
                  <div className="flex justify-between items-start text-xs">
                    <span className="font-bold uppercase">{item.menuItemName}</span>
                    <span className="font-bold">{(item.unitPrice * item.quantity).toFixed(2)} AZN</span>
                  </div>
                  
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center border border-zinc-300 bg-background">
                      <button onClick={() => removeFromCart(item.menuItemId)} className="p-1 px-2 border-r">
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-3 text-xs font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => {
                          const orig = menuStore.find(m => m.id === item.menuItemId);
                          if(orig) addToCart(orig);
                        }} 
                        className="p-1 px-2 border-l"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    
                    <Input
                      placeholder="Qeyd..."
                      value={item.note || ""}
                      onChange={(e) => updateNote(item.menuItemId, e.target.value)}
                      className="h-7 text-[10px] rounded-none bg-background focus-visible:ring-0 flex-1"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-zinc-300 pt-4 mt-4 space-y-3">
          <div className="flex justify-between items-baseline font-bold">
            <span className="text-xs uppercase">CƏMİ MƏBLƏĞ:</span>
            <span className="text-lg">{totalAmount.toFixed(2)} AZN</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" onClick={onCancel} className="rounded-none text-[10px] uppercase">Ləğv Et</Button>
            <Button
              disabled={cart.length === 0 || isSubmitting}
              onClick={handleSubmit}
              className="rounded-none text-[10px] uppercase bg-foreground text-background hover:bg-zinc-800"
            >
              {isSubmitting && <Loader2 className="h-3 w-3 animate-spin mr-1" />}
              Sifariş // POST
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}