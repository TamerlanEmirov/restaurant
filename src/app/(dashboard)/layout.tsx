"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function AppDashboardLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="h-screen w-screen bg-background font-mono flex flex-col items-center justify-center gap-3 select-none">
        <div className="text-sm font-bold tracking-widest animate-pulse uppercase">
          SYS_STATUS // YÜKLƏNİR...
        </div>
        <div className="w-48 h-[1px] bg-border overflow-hidden relative">
          <div className="absolute top-0 left-0 h-full bg-foreground w-1/2 animate-[loading_1s_infinite_linear]" style={{ transformOrigin: 'left' }}></div>
        </div>
      </div>
    );
  }

  if (!session) return null;

  return <DashboardLayout>{children}</DashboardLayout>;
}