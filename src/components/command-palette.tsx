"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import {
  Briefcase,
  Command as CommandIcon,
  CornerDownLeft,
  Download,
  FolderGit2,
  Languages,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  Wrench,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/brand-icons";
import { useLanguage } from "@/lib/language-context";
import { withBasePath } from "@/lib/utils";

type Action = {
  id: string;
  label: string;
  hint?: string;
  icon: React.ComponentType<{ size?: number }>;
  run: () => void;
};

function GithubBrandIcon({ size = 15 }: { size?: number }) {
  return <GithubIcon style={{ width: size, height: size }} />;
}

function LinkedinBrandIcon({ size = 15 }: { size?: number }) {
  return <LinkedinIcon style={{ width: size, height: size }} />;
}

function WhatsappBrandIcon({ size = 15 }: { size?: number }) {
  return <WhatsappIcon style={{ width: size, height: size }} />;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const { t, ui, lang, toggleLang } = useLanguage();
  const { profile } = t;

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const launch = useCallback(() => {
    setOpen(true);
    setCopied(false);
  }, []);

  const goTo = useCallback(
    (hash: string) => {
      close();
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    },
    [close]
  );

  const actions = useMemo<Action[]>(
    () => [
      { id: "projects", label: ui.commandPalette.goToProjects, icon: FolderGit2, run: () => goTo("#projects") },
      {
        id: "experience",
        label: ui.commandPalette.goToExperience,
        icon: Briefcase,
        run: () => goTo("#experience"),
      },
      { id: "skills", label: ui.commandPalette.goToSkills, icon: Wrench, run: () => goTo("#skills") },
      { id: "contact", label: ui.commandPalette.goToContact, icon: Mail, run: () => goTo("#contact") },
      {
        id: "theme",
        label: resolvedTheme === "dark" ? ui.commandPalette.themeToLight : ui.commandPalette.themeToDark,
        icon: resolvedTheme === "dark" ? Sun : Moon,
        run: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          close();
        },
      },
      {
        id: "language",
        label: lang === "fr" ? "Switch to English" : "Passer en français",
        icon: Languages,
        run: () => {
          toggleLang();
          close();
        },
      },
      {
        id: "copy-email",
        label: ui.commandPalette.copyEmail,
        hint: profile.email,
        icon: Mail,
        run: () => {
          navigator.clipboard?.writeText(profile.email);
          setCopied(true);
          setTimeout(() => close(), 600);
        },
      },
      {
        id: "github",
        label: ui.commandPalette.openGithub,
        icon: GithubBrandIcon,
        run: () => {
          window.open(profile.socials.github, "_blank");
          close();
        },
      },
      {
        id: "linkedin",
        label: ui.commandPalette.openLinkedin,
        icon: LinkedinBrandIcon,
        run: () => {
          window.open(profile.socials.linkedin, "_blank");
          close();
        },
      },
      {
        id: "whatsapp",
        label: ui.commandPalette.openWhatsapp,
        icon: WhatsappBrandIcon,
        run: () => {
          window.open(profile.socials.whatsapp, "_blank");
          close();
        },
      },
      {
        id: "cv",
        label: ui.commandPalette.downloadCv,
        icon: Download,
        run: () => {
          window.open(withBasePath(profile.cvUrl), "_blank");
          close();
        },
      },
    ],
    [resolvedTheme, setTheme, close, goTo, ui, lang, toggleLang, profile]
  );

  const filtered = useMemo(
    () => actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase())),
    [actions, query]
  );

  useEffect(() => {
    function onKeyDown(e: globalThis.KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => {
          if (!o) setCopied(false);
          return !o;
        });
      } else if (e.key === "Escape") {
        close();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 10);
      return () => clearTimeout(t);
    }
  }, [open]);

  function onQueryChange(next: string) {
    setQuery(next);
    setActiveIndex(0);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIndex]?.run();
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={launch}
        className="hidden items-center gap-1.5 rounded-full border border-black/10 px-3 py-1.5 font-mono text-xs text-neutral-500 transition hover:border-black/20 hover:text-neutral-800 sm:inline-flex dark:border-white/10 dark:text-neutral-400 dark:hover:border-white/20 dark:hover:text-neutral-100"
        aria-label="Open command palette"
      >
        <Search size={12} />
        <span className="inline-flex items-center gap-0.5">
          <CommandIcon size={11} />K
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center bg-black/40 px-4 pt-[15vh] backdrop-blur-sm"
            onClick={close}
          >
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.15 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-xl border border-black/10 bg-white shadow-2xl dark:border-white/10 dark:bg-neutral-900"
            >
              <div className="flex items-center gap-2 border-b border-black/10 px-4 py-3 dark:border-white/10">
                <Search size={16} className="text-neutral-400" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => onQueryChange(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder={ui.commandPalette.placeholder}
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-400"
                />
                <kbd className="rounded border border-black/10 px-1.5 py-0.5 font-mono text-[10px] text-neutral-400 dark:border-white/10">
                  {ui.commandPalette.esc}
                </kbd>
              </div>

              <div className="max-h-80 overflow-y-auto p-2">
                {filtered.length === 0 && (
                  <p className="px-3 py-6 text-center text-sm text-neutral-400">
                    {ui.commandPalette.empty}
                  </p>
                )}
                {filtered.map((action, index) => {
                  const Icon = action.icon;
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => action.run()}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                        isActive
                          ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                          : "text-neutral-700 dark:text-neutral-200"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={15} />
                        {action.id === "copy-email" && copied ? ui.commandPalette.copyEmailDone : action.label}
                      </span>
                      {isActive && <CornerDownLeft size={13} />}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1 border-t border-black/10 px-4 py-2 font-mono text-[11px] text-neutral-400 dark:border-white/10">
                <Sparkles size={11} />
                {ui.commandPalette.tip}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
