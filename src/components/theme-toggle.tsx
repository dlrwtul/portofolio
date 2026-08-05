"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { ui } = useLanguage();
  const [mounted, setMounted] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- standard next-themes hydration-safe mount flag
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="h-9 w-9" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={ui.nav.ariaTheme}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/70 text-neutral-700 transition hover:scale-105 hover:border-black/20 dark:border-white/10 dark:bg-white/5 dark:text-neutral-200 dark:hover:border-white/20"
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
