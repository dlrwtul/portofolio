"use client";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { SectionHeading } from "@/components/projects";
import { GithubIcon } from "@/components/brand-icons";

function StatImage({
  src,
  alt,
  className,
  fallbackLabel,
  githubUrl,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel: string;
  githubUrl: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <a
        href={githubUrl}
        target="_blank"
        rel="noreferrer"
        className={`flex min-h-[120px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-black/15 p-6 text-center text-sm text-neutral-500 transition hover:border-black/30 hover:text-neutral-700 dark:border-white/15 dark:text-neutral-400 dark:hover:border-white/30 dark:hover:text-neutral-200 ${className ?? ""}`}
      >
        <GithubIcon className="h-5 w-5" />
        {fallbackLabel}
      </a>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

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
          fallback: "Indisponible pour le moment — voir sur GitHub",
        }
      : {
          stats: `GitHub stats for ${profile.githubUsername}`,
          langs: `Most used languages by ${profile.githubUsername}`,
          contrib: `GitHub contribution graph for ${profile.githubUsername}`,
          fallback: "Unavailable right now — view on GitHub",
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
        <StatImage
          src={`https://github-readme-stats.vercel.app/api?username=${profile.githubUsername}&show_icons=true&theme=${statsTheme}&hide_border=true&bg_color=00000000`}
          alt={alts.stats}
          className="w-full rounded-2xl"
          fallbackLabel={alts.fallback}
          githubUrl={profile.socials.github}
        />
        <StatImage
          src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${profile.githubUsername}&layout=compact&theme=${statsTheme}&hide_border=true&bg_color=00000000`}
          alt={alts.langs}
          className="w-full rounded-2xl"
          fallbackLabel={alts.fallback}
          githubUrl={profile.socials.github}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-5 overflow-x-auto rounded-2xl border border-black/10 p-4 dark:border-white/10"
      >
        <StatImage
          src={`https://ghchart.rshah.org/${isDark ? "39d353" : "22863a"}/${profile.githubUsername}`}
          alt={alts.contrib}
          className="min-w-[600px] w-full"
          fallbackLabel={alts.fallback}
          githubUrl={profile.socials.github}
        />
      </motion.div>
    </section>
  );
}
