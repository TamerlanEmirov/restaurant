"use client";

import { useEffect, useState } from "react";
import { StaffMember, StaffRole } from "@/types/staff";
import { Search, UserPlus, Loader2 } from "lucide-react";
import { StaffTable } from "@/features/staff/components/StaffTable";

export default function StaffPage() {
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");

  // Datanı API-dan çəkən funksiya
  const fetchStaff = async () => {
    try {
      const res = await fetch("/api/staff", { cache: "no-store" });
      const result = await res.json();
      if (result.success) {
        setStaff(result.data || []);
      }
    } catch (error) {
      console.error("İşçi heyəti yüklənərkən xəta:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  // Canlı Rol Dəyişmə Əməliyyatı (PATCH)
  const handleRoleChange = async (id: string, newRole: StaffRole) => {
    try {
      const res = await fetch(`/api/staff/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: newRole }),
      });
      if (res.ok) {
        setStaff(prev => prev.map(m => m.id === id ? { ...m, role: newRole } : m));
      }
    } catch (error) {
      console.error("Rol yenilənərkən xəta:", error);
    }
  };

  // Canlı Status Dəyişmə Əməliyyatı (PATCH)
  const handleStatusToggle = async (id: string, currentStatus: "active" | "inactive") => {
    const nextStatus = currentStatus === "active" ? "inactive" : "active";
    try {
      const res = await fetch(`/api/staff/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        setStaff(prev => prev.map(m => m.id === id ? { ...m, status: nextStatus } : m));
      }
    } catch (error) {
      console.error("Status yenilənərkən xəta:", error);
    }
  };

  // Süzgəcləmə Mexanizmi (Axtarış və Rol Filteri)
  const filteredStaff = staff.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(search.toLowerCase()) || 
                          member.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === "all" || member.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center font-mono text-xs text-zinc-500 bg-background">
        <Loader2 className="h-4 w-4 animate-spin mr-2" /> // HEYƏT_SİYAHISI_YÜKLƏNİR...
      </div>
    );
  }

  return (
    <main className="p-6 space-y-6 max-w-7xl mx-auto font-mono">
      
      {/* SƏHİFƏ BAŞLIĞI */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-zinc-200 pb-4 gap-4">
        <div>
          <h1 className="text-sm font-black uppercase tracking-widest">// İŞÇİ_HEYƏTİNİN_İDARƏEDİLMƏSİ</h1>
          <p className="text-[10px] text-muted-foreground mt-0.5">Sistem rolları, giriş icazələri və audit qeydləri.</p>
        </div>
        
        <button 
          onClick={() => {
            const name = prompt("İşçinin Adı və Soyadı:");
            const email = prompt("İşçinin Email ünvanı:");
            const password = prompt("Giriş şifrəsi daxil edin:");
            const role = prompt("Rol daxil edin (admin / waiter / kitchen):") as StaffRole;

            if (name && email && password && role) {
              fetch("/api/staff", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password, role }),
              }).then(() => fetchStaff());
            }
          }}
          className="flex items-center justify-center gap-2 bg-zinc-900 text-background text-xs px-4 py-2 font-bold hover:bg-zinc-800 transition-all rounded-none tracking-tight w-fit"
        >
          <UserPlus className="h-3.5 w-3.5" /> YENİ İŞÇİ ƏLAVƏ ET
        </button>
      </div>

      {/* FİLTR_PANELİ */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-400" />
          <input
            type="text"
            placeholder="Ad və ya email ilə axtar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-background border border-zinc-200 pl-9 pr-4 py-2 text-xs font-mono rounded-none focus:border-foreground outline-none"
          />
        </div>

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="bg-background border border-zinc-200 px-3 py-2 text-xs font-mono rounded-none focus:border-foreground outline-none uppercase tracking-tight cursor-pointer"
        >
          <option value="all">Bütün Rollar</option>
          <option value="admin">Adminlər</option>
          <option value="waiter">Ofisiantlar</option>
          <option value="kitchen">Mətbəx (Aşpazlar)</option>
        </select>
      </div>

      {/* SƏNƏDLƏŞDİRİLMİŞ CƏDVƏL */}
      {filteredStaff.length === 0 ? (
        <div className="border border-dashed border-zinc-200 p-12 text-center text-xs text-muted-foreground uppercase">
          Kriteriyalara uyğun işçi tapılmadı.
        </div>
      ) : (
        <StaffTable 
          staff={filteredStaff} 
          onRoleChange={handleRoleChange} 
          onStatusToggle={handleStatusToggle} 
        />
      )}

    </main>
  );
}