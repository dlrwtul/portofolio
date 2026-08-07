"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/language-context";

const PROMPT = "guest@portfolio:~$";

export default function NotFound() {
  const { ui } = useLanguage();
  const { notFoundPage } = ui;

  return (
    <main className="flex min-h-[80vh] flex-1 items-center justify-center px-6 py-24">
      <div className="w-full max-w-lg rounded-2xl border border-black/10 bg-neutral-950 p-6 font-mono text-sm text-neutral-200 shadow-2xl dark:border-white/10">
        <div className="mb-4 flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-red-500/70" />
          <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/70" />
        </div>

        <p className="text-neutral-400">
          {PROMPT} <span className="text-emerald-400">cd</span> ./this-page
        </p>
        <p className="mt-1 text-red-400">
          {ui.terminal.notFoundPrefix} 404 — {notFoundPage.title}
        </p>

        <p className="mt-4 text-xs uppercase tracking-widest text-emerald-400">
          {notFoundPage.eyebrow}
        </p>
        <p className="mt-2 text-neutral-300">{notFoundPage.description}</p>

        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2 text-xs font-semibold text-neutral-950 transition hover:bg-emerald-400"
        >
          {notFoundPage.cta}
        </Link>
      </div>
    </main>
  );
}
