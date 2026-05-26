"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertCircle, Lock, Mail, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false, // Xətanı tutmaq üçün avtomatik yönləndirməni bağlayırıq
      });

      if (res?.error) {
        setError("E-poçt və ya şifrə yanlışdır. Yenidən cəhd edin.");
        setIsLoading(false);
      } else {
        // Giriş uğurludursa, birbaşa dashboard-a yönləndiririk
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err) {
      setError("Sistem xətası baş verdi. Bir az sonra yenidən cəhd edin.");
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen w-screen grid grid-cols-1 md:grid-cols-2 font-mono bg-background text-foreground overflow-hidden">
      
      {/* SOL TƏRƏF: KINETIC MONOLITH MULTIMEDIA SAHƏSİ (Yalnız böyük ekranlarda görünür) */}
      <div className="hidden md:flex flex-col justify-between p-12 bg-zinc-950 text-zinc-50 border-r border-zinc-800 relative select-none">
        <div className="tracking-tighter font-black text-2xl">
          RESTAURANT<span className="text-zinc-500 font-light">OS</span>
        </div>
        
        <div className="space-y-4">
          <div className="text-[10px] text-zinc-500 tracking-widest uppercase">// core_architecture</div>
          <h2 className="text-3xl font-light tracking-tight leading-none uppercase">
            Sürətli, Minimalist və <br />
            <span className="font-bold">Rol Əsaslı</span> İdarəetmə.
          </h2>
          <p className="text-xs text-zinc-400 max-w-sm font-sans font-light">
            Mətbəx, ofisiant və admin panellərinin bir mərkəzdən real-zamanlı sinxronizasiyası.
          </p>
        </div>

        <div className="text-[10px] text-zinc-600 uppercase tracking-wider">
          sys_status: active // terminal_2026
        </div>
      </div>

      {/* SAĞ TƏRƏF: GİRİŞ FORMU */}
      <div className="flex flex-col justify-center px-6 sm:px-16 md:px-24 bg-background">
        <div className="w-full max-w-sm mx-auto space-y-8">
          
          {/* Mobil üçün kiçik başlıq */}
          <div className="space-y-2 md:hidden">
            <div className="tracking-tighter font-black text-xl">
              RESTAURANT<span className="text-muted-foreground font-light">OS</span>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-xl font-bold uppercase tracking-wider">// SİSTEMƏ GİRİŞ</h1>
            <p className="text-xs text-muted-foreground font-sans font-light">
              Daxili idarəetmə panelinə keçid üçün məlumatlarınızı daxil edin.
            </p>
          </div>

          {/* XƏTA MESAJI PANERLİ */}
          {error && (
            <div className="flex items-start gap-3 p-3 bg-zinc-100 dark:bg-zinc-900 border border-destructive text-destructive text-xs transition-all animate-fade-in">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1 relative">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">E-poçt Ünvanı</label>
              <div className="relative flex items-center">
                <Mail className="absolute left-3 h-4 w-4 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="admin@restaurant.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  required
                  className="pl-10 rounded-none border-border bg-card font-mono text-sm focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0"
                />
              </div>
            </div>

            <div className="space-y-1 relative">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Şifrə</label>
              <div className="relative flex items-center">
                <Lock className="absolute left-3 h-4 w-4 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder="••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  required
                  className="pl-10 rounded-none border-border bg-card font-mono text-sm focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-none font-bold text-xs tracking-widest uppercase py-6 transition-all bg-primary text-primary-foreground hover:bg-zinc-800 dark:hover:bg-zinc-200"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Yoxlanılır...
                </>
              ) : (
                "DAXİL OL"
              )}
            </Button>
          </form>

          {/* DEMO MƏLUMATLAR PANERLİ (Müsahibəçilər və ya test edənlər üçün köməkçi sahə) */}
          <div className="p-4 border border-dashed border-border bg-card space-y-2 text-[11px] text-muted-foreground">
            <div className="font-bold uppercase tracking-wider text-foreground">// Demo Giriş Məlumatları:</div>
            <div><span className="font-bold text-foreground">Admin:</span> admin@restaurant.com (Şifrə: 123456)</div>
            <div><span className="font-bold text-foreground">Ofisiant:</span> waiter@restaurant.com (Şifrə: 123456)</div>
            <div><span className="font-bold text-foreground">Aşpaz:</span> kitchen@restaurant.com (Şifrə: 123456)</div>
          </div>

        </div>
      </div>

    </div>
  );
}