"use client";

import { useMemo } from "react";
import { useRestaurantStore } from "@/store/useRestaurantStore"; // Zustand store inteqrasiyası
import { DollarSign, Clipboard, Layers, CheckCircle } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: React.ComponentType<any>;
}

// KINETIC MONOLITH BRUTALIST STAT CARD COMPONENT
function StatCard({ title, value, description, icon: Icon }: StatCardProps) {
  return (
    <div className="border border-border bg-card p-6 font-mono transition-all duration-200 hover:bg-secondary/10 select-none">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold">
          {title}
        </span>
        <div className="p-2 border border-border bg-background text-foreground">
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <div className="text-2xl font-black tracking-tight mb-1">{value}</div>
      <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
        // {description}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { orders, tables } = useRestaurantStore();

  // Dataların useMemo ilə klient tərəfində aqreqasiya edilməsi
  const stats = useMemo(() => {
    // 1. Ümumi Gəlir (Yalnız 'served' statusunda olan sifarişlərin cəmi)
    const revenue = orders
      .filter((o) => o.status === "served")
      .reduce((sum, o) => sum + o.totalAmount, 0);

    // 2. Aktiv Sifarişlər (Mətbəxdə və ya masada gözləyənlər)
    const activeOrders = orders.filter(
      (o) => o.status === "pending" || o.status === "preparing" || o.status === "ready"
    ).length;

    // 3. Cari Boş Masaların Sayı
    const availableTables = tables.filter((t) => t.status === "available").length;

    // 4. Tamamlanmış Ümumi Sifariş Sayı
    const completedOrdersCount = orders.filter((o) => o.status === "served").length;

    return {
      revenue: `${revenue.toFixed(2)} AZN`,
      activeOrders,
      availableTables,
      completedOrdersCount,
    };
  }, [orders, tables]);

  return (
    <div className="space-y-6 font-mono animate-in fade-in duration-300">
      
      {/* Səhifə Başlığı */}
      <div className="flex flex-col gap-1 border-b border-border pb-4">
        <div className="text-[10px] text-muted-foreground uppercase tracking-widest">
          sys_snapshot // real_time_analytics
        </div>
        <h2 className="text-lg font-bold uppercase tracking-wider">
          // Restoran İcmal Paneli
        </h2>
      </div>

      {/* STATISTIKA GRID-İ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Bugünkü Gəlir"
          value={stats.revenue}
          description="tamamlanmiş satişlar"
          icon={DollarSign}
        />
        <StatCard
          title="Aktiv Sifarişlər"
          value={stats.activeOrders}
          description="mətbəx və servisdə olan"
          icon={Clipboard}
        />
        <StatCard
          title="Boş Masalar"
          value={stats.availableTables}
          description="cari əlçatan masalar"
          icon={Layers}
        />
        <StatCard
          title="Tamamlanan Sifarişlər"
          value={stats.completedOrdersCount}
          description="servis edilmiş ümumi"
          icon={CheckCircle}
        />
      </div>

      {/* RECHARTS CHART CONTAINER (Milestone 4.2-yə hazırlıq) */}
      <div className="border border-border bg-card p-6 min-h-[340px] flex flex-col justify-between relative">
        <div className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold border-b border-border/50 pb-2">
          // satiş dinamikasi (recharts_engine)
        </div>
        <div className="text-center my-auto text-xs text-muted-foreground uppercase tracking-wider animate-pulse">
          Recharts qrafikləri (LineChart & BarChart) inteqrasiya üçün tam hazırdır...
        </div>
        <div className="text-[9px] text-muted-foreground/40 uppercase tracking-widest text-right">
          sub_system: initialized
        </div>
      </div>

    </div>
  );
}