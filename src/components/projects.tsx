"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { useLanguage } from "@/lib/language-context";

export function Projects() {
  const { t, ui } = useLanguage();
  const { projects } = t;

  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow={ui.sections.projects.eyebrow} title={ui.sections.projects.title} />

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className={`group relative flex flex-col justify-between rounded-2xl border border-black/10 p-6 transition hover:-translate-y-1 hover:border-black/20 hover:shadow-lg dark:border-white/10 dark:hover:border-white/20 ${
              project.featured ? "sm:col-span-2 bg-neutral-50 dark:bg-white/5" : ""
            }`}
          >
            <div>
              <h3 className="text-lg font-semibold">{project.title}</h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-black/5 px-2.5 py-1 font-mono text-xs text-neutral-600 dark:bg-white/10 dark:text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex gap-4 text-sm">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-neutral-700 transition hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
                >
                  <GithubIcon className="h-[15px] w-[15px]" />
                  {ui.projectCard.code}
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-neutral-700 transition hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
                >
                  <ExternalLink size={15} />
                  {ui.projectCard.demo}
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
    </div>
  );
}
