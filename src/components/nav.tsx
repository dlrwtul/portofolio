"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Languages, Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon, XIcon } from "@/components/brand-icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { CommandPalette } from "@/components/command-palette";
import { useLanguage } from "@/lib/language-context";

export function Nav() {
  const { t, ui, lang, toggleLang } = useLanguage();
  const { profile } = t;
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "#projects", label: ui.nav.projects },
    { href: "#experience", label: ui.nav.experience },
    { href: "#skills", label: ui.nav.skills },
    { href: "#contact", label: ui.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/70 backdrop-blur-md dark:border-white/5 dark:bg-neutral-950/70">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="#top" className="font-mono text-sm font-semibold tracking-tight">
          {profile.name.split(" ")[0]}
          <span className="text-emerald-500">.</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-neutral-600 sm:flex dark:text-neutral-300">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-neutral-950 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <CommandPalette />
          <button
            type="button"
            onClick={toggleLang}
            aria-label={ui.langToggle.label}
            title={lang === "fr" ? "Switch to English" : "Passer en français"}
            className="inline-flex items-center gap-1 rounded-full border border-black/10 px-2.5 py-1 font-mono text-xs text-neutral-600 transition hover:border-black/20 hover:text-neutral-950 dark:border-white/10 dark:text-neutral-300 dark:hover:border-white/20 dark:hover:text-white"
          >
            <Languages size={13} />
            {lang.toUpperCase()}
          </button>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label={ui.nav.ariaGithub}
            className="hidden text-neutral-600 transition hover:text-neutral-950 sm:inline-block dark:text-neutral-300 dark:hover:text-white"
          >
            <GithubIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label={ui.nav.ariaLinkedin}
            className="hidden text-neutral-600 transition hover:text-neutral-950 sm:inline-block dark:text-neutral-300 dark:hover:text-white"
          >
            <LinkedinIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href={profile.socials.twitter}
            target="_blank"
            rel="noreferrer"
            aria-label={ui.nav.ariaTwitter}
            className="hidden text-neutral-600 transition hover:text-neutral-950 sm:inline-block dark:text-neutral-300 dark:hover:text-white"
          >
            <XIcon className="h-[16px] w-[16px]" />
          </a>
          <a
            href={profile.socials.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label={ui.nav.ariaWhatsapp}
            className="hidden text-neutral-600 transition hover:text-neutral-950 sm:inline-block dark:text-neutral-300 dark:hover:text-white"
          >
            <WhatsappIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label={ui.nav.ariaEmail}
            className="hidden text-neutral-600 transition hover:text-neutral-950 sm:inline-block dark:text-neutral-300 dark:hover:text-white"
          >
            <Mail size={18} />
          </a>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-neutral-700 transition hover:border-black/20 sm:hidden dark:border-white/10 dark:text-neutral-200 dark:hover:border-white/20"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-black/5 px-6 py-4 sm:hidden dark:border-white/5">
          <nav className="flex flex-col gap-4 text-sm text-neutral-600 dark:text-neutral-300">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="transition hover:text-neutral-950 dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex items-center gap-4 border-t border-black/5 pt-4 dark:border-white/5">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label={ui.nav.ariaGithub}
              className="text-neutral-600 transition hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
            >
              <GithubIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={ui.nav.ariaLinkedin}
              className="text-neutral-600 transition hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
            >
              <LinkedinIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={profile.socials.twitter}
              target="_blank"
              rel="noreferrer"
              aria-label={ui.nav.ariaTwitter}
              className="text-neutral-600 transition hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
            >
              <XIcon className="h-[16px] w-[16px]" />
            </a>
            <a
              href={profile.socials.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label={ui.nav.ariaWhatsapp}
              className="text-neutral-600 transition hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
            >
              <WhatsappIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label={ui.nav.ariaEmail}
              className="text-neutral-600 transition hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
