import { LayoutDashboard, Utensils, ClipboardList, Layers, Users, Shield } from "lucide-react";
import { StaffRole } from "@/types/staff";

export interface NavigationItem {
  name: string;
  href: string;
  icon: any;
  roles: StaffRole[];
}

export const navigationItems: NavigationItem[] = [
  { name: "İcmal (Analytics)", href: "/dashboard", icon: LayoutDashboard, roles: ["admin"] },
  { name: "Masalar (Tables)", href: "/tables", icon: Layers, roles: ["admin", "waiter"] },
  { name: "Menyu İdarəetməsi", href: "/menu", icon: Utensils, roles: ["admin"] },
  { name: "Sifarişlər", href: "/orders", icon: ClipboardList, roles: ["admin", "waiter"] },
  { name: "Mətbəx Lenti", href: "/kitchen", icon: Shield, roles: ["admin", "kitchen"] },
  { name: "İşçi Heyəti", href: "/staff", icon: Users, roles: ["admin"] },
];