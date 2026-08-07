"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { withBasePath } from "@/lib/utils";
import { WhatsappIcon } from "@/components/brand-icons";

export function Contact() {
  const { t, ui } = useLanguage();
  const { profile } = t;

  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-black/10 bg-neutral-50 p-10 text-center dark:border-white/10 dark:bg-white/5"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          {ui.sections.contact.eyebrow}
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {ui.sections.contact.title}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-neutral-600 dark:text-neutral-300">
          {ui.sections.contact.description}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={profile.socials.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#1ebe5a]"
          >
            <WhatsappIcon className="h-[18px] w-[18px]" />
            {ui.sections.contact.whatsappCta}
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-2 rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            {profile.email}
            <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="mx-auto mt-8 flex w-fit flex-col items-center gap-2">
          <div className="rounded-xl bg-white p-2 shadow-sm">
            <img
              src={withBasePath("/qr-code.svg")}
              alt={ui.sections.contact.scanQr}
              width={104}
              height={104}
              className="h-[104px] w-[104px]"
            />
          </div>
          <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
            {ui.sections.contact.scanQr}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
