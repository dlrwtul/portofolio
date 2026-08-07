"use client";

import { useEffect, useRef, useState, type ReactNode, type KeyboardEvent } from "react";
import { useLanguage } from "@/lib/language-context";
import type { ContentData } from "@/data/types";
import type { UiStrings } from "@/data/ui";
import { withBasePath } from "@/lib/utils";

type Line = { type: "input" | "output"; content: ReactNode; key: string };

const PROMPT = "guest@portfolio:~$";

function makeKey() {
  return Math.random().toString(36).slice(2);
}

function Welcome({ t, ui }: { t: ContentData; ui: UiStrings }) {
  return (
    <div className="space-y-1">
      <p>
        {ui.terminal.welcomeBefore} {t.profile.name}
        {ui.terminal.welcomeMiddle} <span className="text-emerald-400">help</span>{" "}
        {ui.terminal.welcomeAfter}
      </p>
    </div>
  );
}

function HelpOutput({ ui }: { ui: UiStrings }) {
  return (
    <div>
      <p className="text-neutral-400">{ui.terminal.help}</p>
      <ul className="mt-1 space-y-0.5">
        {ui.terminal.rows.map((row) => (
          <li key={row.cmd}>
            <span className="text-emerald-400">{row.cmd.padEnd(14, " ")}</span>
            <span className="text-neutral-400">{row.desc}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function WhoAmI({ t, ui }: { t: ContentData; ui: UiStrings }) {
  const { profile } = t;
  return (
    <div className="space-y-1">
      <p>
        <span className="text-emerald-400">{ui.terminal.labels.name}</span> · {profile.name}
      </p>
      <p>
        <span className="text-emerald-400">{ui.terminal.labels.role}</span> · {profile.role}
      </p>
      <p>
        <span className="text-emerald-400">{ui.terminal.labels.location}</span> · {profile.location}
      </p>
      <p className="text-neutral-300">{profile.bio}</p>
    </div>
  );
}

function SkillsOutput({ t }: { t: ContentData }) {
  return (
    <div className="space-y-1">
      {t.skills.map((group) => (
        <p key={group.category}>
          <span className="text-emerald-400">{group.category.padEnd(12, " ")}</span>
          <span className="text-neutral-300">{group.items.join(", ")}</span>
        </p>
      ))}
    </div>
  );
}

function ExperienceOutput({ t }: { t: ContentData }) {
  return (
    <div className="space-y-3">
      {t.experience.map((job) => (
        <div key={job.company}>
          <p>
            <span className="text-emerald-400">{job.role}</span>{" "}
            <span className="text-neutral-500">@ {job.company}</span>
          </p>
          <p className="text-neutral-500">
            {job.period} · {job.location}
          </p>
        </div>
      ))}
    </div>
  );
}

function EducationOutput({ t }: { t: ContentData }) {
  return (
    <div className="space-y-1.5">
      {t.education.map((entry) => (
        <p key={entry.degree}>
          <span className="text-emerald-400">{entry.degree}</span>{" "}
          <span className="text-neutral-500">— {entry.school} ({entry.period})</span>
        </p>
      ))}
    </div>
  );
}

function ProjectsOutput({ t }: { t: ContentData }) {
  return (
    <div className="space-y-1.5">
      {t.projects.map((project, i) => {
        const url = project.githubUrl ?? project.liveUrl;
        return (
          <p key={project.title}>
            <span className="text-neutral-500">{i + 1}.</span>{" "}
            <span className="text-emerald-400">{project.title}</span>{" "}
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="text-sky-400 underline decoration-dotted underline-offset-2 hover:text-sky-300"
              >
                {url.replace(/^https?:\/\//, "")}
              </a>
            )}
          </p>
        );
      })}
    </div>
  );
}

function ContactOutput({ t, ui }: { t: ContentData; ui: UiStrings }) {
  const { profile } = t;
  return (
    <div className="space-y-1">
      <p>
        <span className="text-emerald-400">{ui.terminal.contactLabels.email}</span> ·{" "}
        <a href={`mailto:${profile.email}`} className="text-sky-400 hover:text-sky-300">
          {profile.email}
        </a>
      </p>
      <p>
        <span className="text-emerald-400">{ui.terminal.contactLabels.github}</span> ·{" "}
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noreferrer"
          className="text-sky-400 hover:text-sky-300"
        >
          {profile.socials.github}
        </a>
      </p>
      <p>
        <span className="text-emerald-400">{ui.terminal.contactLabels.linkedin}</span> ·{" "}
        <a
          href={profile.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          className="text-sky-400 hover:text-sky-300"
        >
          {profile.socials.linkedin}
        </a>
      </p>
      <p>
        <span className="text-emerald-400">{ui.terminal.contactLabels.twitter}</span> ·{" "}
        <a
          href={profile.socials.twitter}
          target="_blank"
          rel="noreferrer"
          className="text-sky-400 hover:text-sky-300"
        >
          {profile.socials.twitter}
        </a>
      </p>
      <p>
        <span className="text-emerald-400">{ui.terminal.contactLabels.whatsapp}</span> ·{" "}
        <a
          href={profile.socials.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="text-sky-400 hover:text-sky-300"
        >
          {profile.socials.whatsapp}
        </a>
      </p>
    </div>
  );
}

function runCommand(raw: string, t: ContentData, ui: UiStrings): ReactNode | null {
  const cmd = raw.trim().toLowerCase();
  const { profile } = t;

  if (cmd === "") return <span />;
  if (cmd === "help") return <HelpOutput ui={ui} />;
  if (cmd === "whoami" || cmd === "about") return <WhoAmI t={t} ui={ui} />;
  if (cmd === "skills") return <SkillsOutput t={t} />;
  if (cmd === "projects" || cmd === "ls") return <ProjectsOutput t={t} />;
  if (cmd === "experience") return <ExperienceOutput t={t} />;
  if (cmd === "education") return <EducationOutput t={t} />;
  if (cmd === "contact") return <ContactOutput t={t} ui={ui} />;
  if (cmd === "github") {
    if (typeof window !== "undefined") window.open(profile.socials.github, "_blank");
    return (
      <p className="text-neutral-400">
        {ui.terminal.githubOpening}
        {profile.githubUsername}…
      </p>
    );
  }
  if (cmd === "sudo hire-me") {
    return (
      <p className="text-amber-400">
        {ui.terminal.hireMe} {profile.email} {ui.terminal.hireMeSuffix}
      </p>
    );
  }
  if (cmd === "date") return <p>{new Date().toLocaleString(ui.terminal.dateLocale)}</p>;
  if (cmd === "cv" || cmd === "resume") {
    if (typeof window !== "undefined") window.open(withBasePath(profile.cvUrl), "_blank");
    return <p className="text-neutral-400">{ui.terminal.cvDownloading}</p>;
  }

  return (
    <p className="text-red-400">
      {ui.terminal.notFoundPrefix} {raw}. {ui.terminal.notFoundSuffix}{" "}
      <span className="text-emerald-400">help</span>.
    </p>
  );
}

export function Terminal() {
  const { t, ui, lang } = useLanguage();
  const [lines, setLines] = useState<Line[]>([
    { type: "output", content: <Welcome t={t} ui={ui} />, key: makeKey() },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- resets terminal session when the language toggle changes
    setLines([{ type: "output", content: <Welcome t={t} ui={ui} />, key: makeKey() }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only reset on language change, not on every t/ui reference
  }, [lang]);

  function submit() {
    const cmd = value;
    if (cmd.trim().toLowerCase() === "clear") {
      setLines([]);
      setValue("");
      setHistory((h) => [...h, cmd]);
      setHistoryIndex(null);
      return;
    }

    const output = runCommand(cmd, t, ui);
    setLines((prev) => [
      ...prev,
      { type: "input", content: cmd, key: makeKey() },
      ...(output ? [{ type: "output" as const, content: output, key: makeKey() }] : []),
    ]);
    if (cmd.trim() !== "") setHistory((h) => [...h, cmd]);
    setHistoryIndex(null);
    setValue("");
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      submit();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIndex = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setValue(history[nextIndex]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === null) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex >= history.length) {
        setHistoryIndex(null);
        setValue("");
      } else {
        setHistoryIndex(nextIndex);
        setValue(history[nextIndex]);
      }
    }
  }

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="w-full max-w-2xl overflow-hidden rounded-xl border border-white/10 bg-neutral-950 font-mono text-sm shadow-2xl shadow-black/20"
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/5 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
        <span className="ml-3 text-xs text-neutral-500">{PROMPT}</span>
      </div>

      <div ref={bodyRef} className="h-72 overflow-y-auto px-4 py-3 text-neutral-200">
        {lines.map((line) =>
          line.type === "input" ? (
            <p key={line.key} className="flex gap-2">
              <span className="shrink-0 text-emerald-400">{PROMPT}</span>
              <span>{line.content}</span>
            </p>
          ) : (
            <div key={line.key} className="py-1">
              {line.content}
            </div>
          )
        )}

        <div className="flex items-center gap-2">
          <span className="shrink-0 text-emerald-400">{PROMPT}</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Terminal du portfolio"
            className="flex-1 bg-transparent text-neutral-100 outline-none"
          />
        </div>
      </div>
    </div>
  );
}
