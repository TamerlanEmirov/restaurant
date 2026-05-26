"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface CategoryFilterProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

export function CategoryFilter({
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between bg-card p-4 border border-border font-mono">
      <div className="relative flex-1 max-w-md flex items-center">
        <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Yemək adı və ya təsviri ilə axtar..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 rounded-none border-border bg-background focus-visible:ring-1 focus-visible:ring-offset-0 text-sm"
        />
      </div>

      <Tabs
        value={activeCategory}
        onValueChange={(val: string) => setActiveCategory(val)} // Tip aşkar olaraq string təyin edildi
        className="w-auto"
      >
        <TabsList className="bg-background border border-border rounded-none h-10 p-1 space-x-1">
          <TabsTrigger value="all" className="rounded-none text-xs uppercase font-bold tracking-wider data-[state=active]:bg-foreground data-[state=active]:text-background">HAMSİ</TabsTrigger>
          <TabsTrigger value="main" className="rounded-none text-xs uppercase font-bold tracking-wider data-[state=active]:bg-foreground data-[state=active]:text-background">ƏSAS</TabsTrigger>
          <TabsTrigger value="appetizer" className="rounded-none text-xs uppercase font-bold tracking-wider data-[state=active]:bg-foreground data-[state=active]:text-background">QƏLYANALTI</TabsTrigger>
          <TabsTrigger value="dessert" className="rounded-none text-xs uppercase font-bold tracking-wider data-[state=active]:bg-foreground data-[state=active]:text-background">ŞİRNİYYAT</TabsTrigger>
          <TabsTrigger value="beverage" className="rounded-none text-xs uppercase font-bold tracking-wider data-[state=active]:bg-foreground data-[state=active]:text-background">İÇKİ</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}