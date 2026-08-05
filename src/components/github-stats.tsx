"use client";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { SectionHeading } from "@/components/projects";

export function GithubStats() {
  const { t, ui, lang } = useLanguage();
  const { profile } = t;
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- standard next-themes hydration-safe mount flag
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";
  const statsTheme = isDark ? "dark" : "default";
  const alts =
    lang === "fr"
      ? {
          stats: `Statistiques GitHub de ${profile.githubUsername}`,
          langs: `Langages les plus utilisés par ${profile.githubUsername}`,
          contrib: `Graphe de contributions GitHub de ${profile.githubUsername}`,
        }
      : {
          stats: `GitHub stats for ${profile.githubUsername}`,
          langs: `Most used languages by ${profile.githubUsername}`,
          contrib: `GitHub contribution graph for ${profile.githubUsername}`,
        };

  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow={ui.sections.githubStats.eyebrow} title={ui.sections.githubStats.title} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mt-10 grid gap-5 sm:grid-cols-2"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://github-readme-stats.vercel.app/api?username=${profile.githubUsername}&show_icons=true&theme=${statsTheme}&hide_border=true&bg_color=00000000`}
          alt={alts.stats}
          className="w-full rounded-2xl"
          loading="lazy"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${profile.githubUsername}&layout=compact&theme=${statsTheme}&hide_border=true&bg_color=00000000`}
          alt={alts.langs}
          className="w-full rounded-2xl"
          loading="lazy"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-5 overflow-x-auto rounded-2xl border border-black/10 p-4 dark:border-white/10"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://ghchart.rshah.org/${isDark ? "39d353" : "22863a"}/${profile.githubUsername}`}
          alt={alts.contrib}
          className="min-w-[600px] w-full"
          loading="lazy"
        />
      </motion.div>
    </section>
  );
}
