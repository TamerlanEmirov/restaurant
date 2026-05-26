"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { X } from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-background text-foreground">
      {/* Sabit Geniş Ekran Sidebar */}
      <Sidebar className="hidden md:flex md:w-64 shrink-0" />

      {/* Slide-over Mobil Sidebar */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden bg-background/80 backdrop-blur-sm">
          <div className="relative w-64 h-full flex flex-col bg-card border-r border-border">
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-4 right-[-40px] p-1.5 bg-primary text-primary-foreground border border-primary"
            >
              <X className="h-4 w-4" />
            </button>
            <Sidebar className="w-full border-r-0" />
          </div>
          <div className="flex-1" onClick={() => setIsMobileMenuOpen(false)} />
        </div>
      )}

      {/* Əsas Panel */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onMenuClick={() => setIsMobileMenuOpen(true)} />
        <main className="flex-1 overflow-y-auto p-6 bg-secondary/30">
          {children}
        </main>
      </div>
    </div>
  );
}