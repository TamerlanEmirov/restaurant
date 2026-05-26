"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { cn } from "@/lib/utils";
import { navigationItems } from "@/lib/navigation";

interface SidebarProps {
  className?: string;
}

export default function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const userRole = session?.user?.role;

  // Rol filterlənməsi
  const filteredItems = navigationItems.filter(
    (item) => userRole && item.roles.includes(userRole)
  );

  return (
    <div className={cn("h-full border-r border-border bg-card flex flex-col font-mono", className)}>
      {/* Kinetic Monolith Stilində Logo */}
      <div className="h-16 flex items-center px-6 border-b border-border tracking-tighter font-black text-xl">
        RESTAURANT<span className="text-muted-foreground font-light">OS</span>
      </div>
      
      {/* Menyu Linkləri */}
      <nav className="flex-1 p-4 space-y-1">
        {filteredItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-150 border",
                isActive
                  ? "bg-primary text-primary-foreground border-primary font-bold"
                  : "text-muted-foreground bg-transparent border-transparent hover:bg-secondary hover:text-foreground hover:border-border"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.name}
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-border text-[11px] text-muted-foreground uppercase tracking-widest text-center">
        v1.0.0 // 2026
      </div>
    </div>
  );
}