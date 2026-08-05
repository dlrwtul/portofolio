"use client";

import { motion } from "framer-motion";
import { GitCommitHorizontal, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { SectionHeading } from "@/components/projects";

export function Experience() {
  const { t, ui } = useLanguage();
  const { experience, education } = t;

  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow={ui.sections.experience.eyebrow} title={ui.sections.experience.title} />

      <div className="relative mt-10 border-l border-black/10 pl-8 dark:border-white/10">
        {experience.map((job, index) => (
          <motion.div
            key={job.company}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="relative pb-10 last:pb-0"
          >
            <span
              className={`absolute -left-[38px] flex h-5 w-5 items-center justify-center rounded-full border ${
                job.current
                  ? "border-emerald-500 bg-emerald-500/20 text-emerald-500"
                  : "border-black/20 bg-white text-neutral-400 dark:border-white/20 dark:bg-neutral-950"
              }`}
            >
              <GitCommitHorizontal size={12} />
            </span>

            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="text-base font-semibold">
                {job.role} <span className="text-neutral-400">@</span> {job.company}
              </h3>
              {job.current && (
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  {ui.sections.experience.current}
                </span>
              )}
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-neutral-500 dark:text-neutral-400">
              <span>{job.period}</span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={12} />
                {job.location}
              </span>
            </div>

            <ul className="mt-3 space-y-1.5 text-sm text-neutral-600 dark:text-neutral-300">
              {job.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-600" />
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="mt-3 flex flex-wrap gap-2">
              {job.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full bg-black/5 px-2.5 py-1 font-mono text-xs text-neutral-600 dark:bg-white/10 dark:text-neutral-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16">
        <h3 className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          {ui.sections.experience.formation}
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {education.map((entry, index) => (
            <motion.div
              key={entry.degree}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="rounded-2xl border border-black/10 p-4 dark:border-white/10"
            >
              <p className="text-sm font-medium">{entry.degree}</p>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">{entry.school}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-500 dark:text-neutral-500">
                <span>{entry.period}</span>
                {entry.mention && (
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-emerald-600 dark:text-emerald-400">
                    {entry.mention}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
