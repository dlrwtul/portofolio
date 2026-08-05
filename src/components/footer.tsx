"use client";

import { useLanguage } from "@/lib/language-context";

export function Footer() {
  const { t, ui } = useLanguage();
  const { profile } = t;

  return (
    <footer className="mt-auto border-t border-black/5 px-6 py-8 text-center text-sm text-neutral-500 dark:border-white/5 dark:text-neutral-500">
      <p>
        © {new Date().getFullYear()} {profile.name} — {ui.footer.builtWith}
      </p>
    </footer>
  );
}
