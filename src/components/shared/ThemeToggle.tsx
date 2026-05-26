"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    // Brauzer yaddaşına və ya sistem izinə baxırıq
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    
    const initialTheme = savedTheme || systemTheme;
    setTheme(initialTheme);
    
    if (initialTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (theme === "light") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setTheme("dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setTheme("light");
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 border border-border bg-card hover:bg-secondary transition-all text-foreground flex items-center justify-center font-mono text-xs gap-2"
      aria-label="Temanı Dəyiş"
    >
      {theme === "light" ? (
        <>
          <Moon className="h-3.5 w-3.5" />
          <span className="hidden lg:inline text-[10px] font-bold tracking-wider">DARK</span>
        </>
      ) : (
        <>
          <Sun className="h-3.5 w-3.5" />
          <span className="hidden lg:inline text-[10px] font-bold tracking-wider">LIGHT</span>
        </>
      )}
    </button>
  );
}