"use client";

import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import { navigationItems } from "@/lib/navigation";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/shared/ThemeToggle"; // YENİ ƏLAVƏ
import { LogOut, User } from "lucide-react";

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  const { data: session } = useSession();
  const pathname = usePathname();

  const currentRoute = navigationItems.find((item) => item.href === pathname);

  return (
    <header className="h-16 border-b border-border bg-background flex items-center justify-between px-6 font-mono">
      <div className="flex items-center gap-4">
        {/* Mobil Menyu Düyməsi */}
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2 border border-border bg-card hover:bg-secondary transition-all text-xs font-bold"
        >
          MENU
        </button>
        
        <h1 className="text-sm font-bold uppercase tracking-wider hidden sm:block">
          {currentRoute ? `// ${currentRoute.name}` : "// Dashboard"}
        </h1>
      </div>

      {/* Profil, Tema Seçimi və Çıxış */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Tema Dəyişdirici Komponentimiz */}
        <ThemeToggle />

        {/* İstifadəçi Avatar Kartı */}
        <div className="flex items-center gap-2 border border-border px-3 py-1.5 bg-card">
          <div className="h-5 w-5 bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
            {session?.user?.name ? session.user.name[0].toUpperCase() : <User className="h-3 w-3" />}
          </div>
          <div className="flex flex-col text-left hidden xs:flex">
            <span className="text-xs font-bold leading-none">{session?.user?.name}</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{session?.user?.role}</span>
          </div>
        </div>

        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="border-border hover:bg-destructive hover:text-destructive-foreground transition-all flex items-center gap-2 text-xs"
        >
          <LogOut className="h-3 w-3" />
          <span className="hidden sm:inline">ÇIXIŞ</span>
        </Button>
      </div>
    </header>
  );
}