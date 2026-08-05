"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { useLanguage } from "@/lib/language-context";
import { Typewriter } from "@/components/typewriter";
import { Terminal } from "@/components/terminal";

export function Hero() {
  const { t, ui, lang } = useLanguage();
  const { profile } = t;

  return (
    <section id="top" className="relative overflow-hidden px-6 pt-20 pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <motion.div
          className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-400/30 blur-3xl dark:bg-emerald-500/20"
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-sky-400/30 blur-3xl dark:bg-sky-500/20"
          animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="mx-auto flex max-w-5xl flex-col items-start gap-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-full border border-black/10 px-3 py-1 font-mono text-xs text-neutral-600 dark:border-white/10 dark:text-neutral-400"
        >
          {ui.hero.badge}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl font-bold tracking-tight sm:text-6xl"
        >
          {ui.hero.greetingPrefix} {profile.name.split(" ")[0]}.
          <br />
          <span className="text-neutral-500 dark:text-neutral-400">
            <Typewriter key={lang} words={ui.hero.roles} />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-xl text-lg text-neutral-600 dark:text-neutral-300"
        >
          {profile.bio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            {ui.hero.ctaProjects}
            <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
          </a>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-black/10 px-5 py-2.5 text-sm font-medium transition hover:border-black/20 dark:border-white/10 dark:hover:border-white/20"
          >
            <GithubIcon className="h-4 w-4" />
            {ui.hero.ctaGithub}
          </a>
          <Link
            href={profile.cvUrl}
            download
            className="inline-flex items-center gap-2 rounded-full border border-black/10 px-5 py-2.5 text-sm font-medium transition hover:border-black/20 dark:border-white/10 dark:hover:border-white/20"
          >
            <Download size={16} />
            {ui.hero.ctaCv}
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full"
        >
          <Terminal />
        </motion.div>
      </div>
    </section>
  );
}
