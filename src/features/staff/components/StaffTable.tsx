"use client";

import React from "react";
import { StaffMember, StaffRole } from "@/types/staff";
import { Shield, User, Utensils } from "lucide-react";

interface StaffTableProps {
  staff: StaffMember[];
  onRoleChange: (id: string, newRole: StaffRole) => void;
  onStatusToggle: (id: string, currentStatus: "active" | "inactive") => void;
}

// Sənin rəsmi 3 roluna uyğun ikonlar
const RoleIcon = ({ role }: { role: StaffRole }) => {
  switch (role) {
    case "admin": return <Shield className="h-3.5 w-3.5 text-red-500" />;
    case "waiter": return <User className="h-3.5 w-3.5 text-blue-500" />;
    case "kitchen": return <Utensils className="h-3.5 w-3.5 text-amber-500" />;
  }
};

export function StaffTable({ staff, onRoleChange, onStatusToggle }: StaffTableProps) {
  return (
    <div className="border border-foreground bg-background overflow-x-auto rounded-none font-mono">
      <table className="w-full text-left text-xs border-collapse">
        <thead>
          <tr className="border-b border-foreground bg-zinc-50 uppercase text-[10px] tracking-wider text-muted-foreground">
            <th className="p-3 font-bold">// İŞÇİ_AD_VƏ_EMAİL</th>
            <th className="p-3 font-bold">MÖVQE / ROL</th>
            <th className="p-3 font-bold text-center">SİSTƏM_STATUSU</th>
            <th className="p-3 font-bold text-right">YARADILMA_TARİXİ</th>
          </tr>
        </thead>
        <tbody>
          {staff.map((member) => (
            <tr 
              key={member.id} 
              className="border-b border-zinc-100 last:border-none hover:bg-zinc-50/50 transition-colors"
            >
              {/* AD VƏ EMAİL */}
              <td className="p-3">
                <div className="font-bold uppercase text-foreground">{member.name}</div>
                <div className="text-[10px] text-muted-foreground font-sans lowercase">{member.email}</div>
              </td>

              {/* ROL SELECT DROPDOWN */}
              <td className="p-3">
                <div className="flex items-center gap-2">
                  <RoleIcon role={member.role} />
                  <select
                    value={member.role}
                    onChange={(e) => onRoleChange(member.id, e.target.value as StaffRole)}
                    className="bg-transparent border border-zinc-200 px-2 py-1 text-xs font-mono rounded-none focus:border-foreground outline-none uppercase tracking-tight cursor-pointer"
                  >
                    <option value="admin">Admin</option>
                    <option value="waiter">Ofisant</option>
                    <option value="kitchen">Aşpaz</option>
                  </select>
                </div>
              </td>

              {/* STATUS ACTION TOGGLE */}
              <td className="p-3 text-center">
                <button
                  onClick={() => onStatusToggle(member.id, member.status)}
                  className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest border transition-all rounded-none ${
                    member.status === "active"
                      ? "bg-background text-foreground border-zinc-900 hover:bg-zinc-900 hover:text-background"
                      : "bg-zinc-100 text-zinc-400 border-zinc-200 line-through"
                  }`}
                >
                  {member.status === "active" ? "Aktiv" : "Blokda"}
                </button>
              </td>

              {/* TARİX (Sənin strukturundakı 'createdAt' sahəsi istifadə olunur) */}
              <td className="p-3 text-right text-muted-foreground text-[11px]">
                {member.createdAt ? new Date(member.createdAt).toLocaleDateString("az-AZ") : "---"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}