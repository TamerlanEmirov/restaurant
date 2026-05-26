"use client";

import { MenuItem } from "@/types/menu";
import { useMenuForm } from "../hooks/useMenuForm";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Loader2, Image as ImageIcon } from "lucide-react";

interface MenuFormProps {
  isOpen: boolean;
  onClose: () => void;
  editItem: MenuItem | null;
  onSuccess: (item: MenuItem, isEdit: boolean) => void;
}

export function MenuForm({ isOpen, onClose, editItem, onSuccess }: MenuFormProps) {
  const { form, onSubmit, isSubmitting, imageUrlWatch } = useMenuForm({
    editItem,
    onSuccess,
    onClose,
  });

  const { register, formState: { errors }, setValue, watch } = form;
  const currentCategory = watch("category");
  const currentAvailable = watch("isAvailable");

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[480px] rounded-none border border-border bg-background font-mono text-foreground p-6">

        <DialogHeader className="border-b border-border pb-4 mb-4">
          <DialogTitle className="text-sm font-bold uppercase tracking-widest text-left">
            {editItem ? `// REDAKTƏ_EDİLİR: ${editItem.name}` : "// YENİ_YEMƏK_ƏLAVƏSİ"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-4 text-xs">

          {/* ADI */}
          <div className="space-y-1">
            <label className="uppercase font-bold tracking-wider text-muted-foreground">Yeməyin Adı *</label>
            <Input
              {...register("name")}
              placeholder="Məs: Quzu Sac"
              className="rounded-none border-border focus-visible:ring-1 focus-visible:ring-offset-0"
            />
            {errors.name && (
              <p className="text-destructive text-[10px] uppercase font-bold">{errors.name.message}</p>
            )}
          </div>

          {/* TƏSVİRİ */}
          <div className="space-y-1">
            <label className="uppercase font-bold tracking-wider text-muted-foreground">Qısa Təsvir</label>
            <textarea
              {...register("description")}
              placeholder="Yeməyin tərkibi, hazırlanma üslubu..."
              className="w-full min-h-[60px] bg-background border border-border p-2 focus-visible:outline-none focus:border-foreground rounded-none resize-none text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* QİYMƏT */}
            <div className="space-y-1">
              <label className="uppercase font-bold tracking-wider text-muted-foreground">Qiymət (AZN) *</label>
              <Input
                type="number"
                step="0.01"
                placeholder="0.00"
                {...register("price", { valueAsNumber: true })}
                className="rounded-none border-border focus-visible:ring-1 focus-visible:ring-offset-0"
              />
              {errors.price && (
                <p className="text-destructive text-[10px] uppercase font-bold">{errors.price.message}</p>
              )}
            </div>

            {/* HAZIRLANMA VAXTI */}
            <div className="space-y-1">
              <label className="uppercase font-bold tracking-wider text-muted-foreground">Vaxt (Dəqiqə)</label>
              <Input
                type="number"
                {...register("preparationTime", { valueAsNumber: true })}
                className="rounded-none border-border focus-visible:ring-1 focus-visible:ring-offset-0"
              />
            </div>
          </div>

          {/* KATEQORİYA */}
          <div className="space-y-1">
            <label className="uppercase font-bold tracking-wider text-muted-foreground">Kateqoriya *</label>
            <select
              value={currentCategory}
              onChange={(e) => setValue("category", e.target.value as MenuItem["category"])}
              className="w-full h-10 bg-background border border-border p-2 rounded-none focus:outline-none focus:border-foreground text-sm font-mono cursor-pointer"
            >
              <option value="main">Əsas Yemək</option>
              <option value="appetizer">Qəlyanaltı</option>
              <option value="dessert">Şirniyyat</option>
              <option value="beverage">İçki</option>
              <option value="special">Xüsusi</option>
            </select>
          </div>

          {/* ŞƏKİL URL VƏ PREVIEW */}
          <div className="space-y-2">
            <div className="space-y-1">
              <label className="uppercase font-bold tracking-wider text-muted-foreground">Şəkil URL</label>
              <Input
                {...register("imageUrl")}
                placeholder="https://images.unsplash.com/..."
                className="rounded-none border-border focus-visible:ring-1 focus-visible:ring-offset-0"
              />
              {errors.imageUrl && (
                <p className="text-destructive text-[10px] uppercase font-bold">{errors.imageUrl.message}</p>
              )}
            </div>

            {imageUrlWatch ? (
              <div className="h-28 w-full border border-dashed border-border overflow-hidden bg-secondary/10 relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrlWatch}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = "none";
                  }}
                />
              </div>
            ) : (
              <div className="h-12 w-full border border-dashed border-border flex items-center justify-center gap-2 text-muted-foreground text-[10px] uppercase tracking-widest">
                <ImageIcon className="h-3 w-3" /> Şəkil linki yoxdur
              </div>
            )}
          </div>

          {/* STATUS */}
          <div className="flex items-center justify-between border border-border p-3 bg-secondary/10">
            <div className="space-y-0.5">
              <div className="font-bold uppercase tracking-wider">Anbar Statusu</div>
              <div className="text-[10px] text-muted-foreground uppercase">// sifariş üçün əlçatanliq</div>
            </div>
            <Switch
              checked={currentAvailable}
              onCheckedChange={(checked) => setValue("isAvailable", checked)}
              className="data-[state=checked]:bg-foreground data-[state=unchecked]:bg-zinc-700 rounded-none"
            />
          </div>

          {/* DÜYMƏLƏR */}
          <div className="flex justify-end gap-2 pt-2 border-t border-border mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="rounded-none font-bold uppercase tracking-wider text-xs"
            >
              Ləğv Et
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="rounded-none font-bold uppercase tracking-wider text-xs bg-foreground text-background hover:bg-zinc-800 dark:hover:bg-zinc-200 min-w-[100px]"
            >
              {isSubmitting ? <Loader2 className="h-3 w-3 animate-spin mx-auto" /> : "Yadda Saxla"}
            </Button>
          </div>

        </form>
      </DialogContent>
    </Dialog>
  );
}
