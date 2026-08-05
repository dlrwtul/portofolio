"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/profile";
import { SectionHeading } from "@/components/projects";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow="Boîte à outils" title="Compétences" />

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group, index) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
            className="rounded-2xl border border-black/10 p-5 dark:border-white/10"
          >
            <h3 className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              {group.category}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
              {group.items.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-neutral-400 dark:bg-neutral-600" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
