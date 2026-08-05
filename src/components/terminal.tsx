"use client";

import { useEffect, useRef, useState, type ReactNode, type KeyboardEvent } from "react";
import { profile, projects, skills, experience, education } from "@/data/profile";

type Line = { type: "input" | "output"; content: ReactNode; key: string };

const PROMPT = "guest@portfolio:~$";

function makeKey() {
  return Math.random().toString(36).slice(2);
}

function Welcome() {
  return (
    <div className="space-y-1">
      <p>
        Bienvenue sur le portfolio de {profile.name}. Tapez{" "}
        <span className="text-emerald-400">help</span> pour voir les commandes disponibles.
      </p>
    </div>
  );
}

function HelpOutput() {
  const rows: [string, string][] = [
    ["whoami", "à propos de moi"],
    ["skills", "compétences techniques"],
    ["projects", "liste de projets"],
    ["experience", "parcours professionnel"],
    ["education", "formation académique"],
    ["contact", "comment me joindre"],
    ["github", "ouvrir mon profil GitHub"],
    ["sudo hire-me", "🤫"],
    ["clear", "vider le terminal"],
  ];
  return (
    <div>
      <p className="text-neutral-400">Commandes disponibles :</p>
      <ul className="mt-1 space-y-0.5">
        {rows.map(([cmd, desc]) => (
          <li key={cmd}>
            <span className="text-emerald-400">{cmd.padEnd(14, " ")}</span>
            <span className="text-neutral-400">{desc}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function WhoAmI() {
  return (
    <div className="space-y-1">
      <p>
        <span className="text-emerald-400">Nom</span> · {profile.name}
      </p>
      <p>
        <span className="text-emerald-400">Rôle</span> · {profile.role}
      </p>
      <p>
        <span className="text-emerald-400">Localisation</span> · {profile.location}
      </p>
      <p className="text-neutral-300">{profile.bio}</p>
    </div>
  );
}

function SkillsOutput() {
  return (
    <div className="space-y-1">
      {skills.map((group) => (
        <p key={group.category}>
          <span className="text-emerald-400">{group.category.padEnd(12, " ")}</span>
          <span className="text-neutral-300">{group.items.join(", ")}</span>
        </p>
      ))}
    </div>
  );
}

function ExperienceOutput() {
  return (
    <div className="space-y-3">
      {experience.map((job) => (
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

function EducationOutput() {
  return (
    <div className="space-y-1.5">
      {education.map((entry) => (
        <p key={entry.degree}>
          <span className="text-emerald-400">{entry.degree}</span>{" "}
          <span className="text-neutral-500">— {entry.school} ({entry.period})</span>
        </p>
      ))}
    </div>
  );
}

function ProjectsOutput() {
  return (
    <div className="space-y-1.5">
      {projects.map((project, i) => {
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

function ContactOutput() {
  return (
    <div className="space-y-1">
      <p>
        <span className="text-emerald-400">email</span> ·{" "}
        <a href={`mailto:${profile.email}`} className="text-sky-400 hover:text-sky-300">
          {profile.email}
        </a>
      </p>
      <p>
        <span className="text-emerald-400">github</span> ·{" "}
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
        <span className="text-emerald-400">linkedin</span> ·{" "}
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
        <span className="text-emerald-400">twitter</span> ·{" "}
        <a
          href={profile.socials.twitter}
          target="_blank"
          rel="noreferrer"
          className="text-sky-400 hover:text-sky-300"
        >
          {profile.socials.twitter}
        </a>
      </p>
    </div>
  );
}

function runCommand(raw: string): ReactNode | null {
  const cmd = raw.trim().toLowerCase();

  if (cmd === "") return <span />;
  if (cmd === "help") return <HelpOutput />;
  if (cmd === "whoami" || cmd === "about") return <WhoAmI />;
  if (cmd === "skills") return <SkillsOutput />;
  if (cmd === "projects" || cmd === "ls") return <ProjectsOutput />;
  if (cmd === "experience") return <ExperienceOutput />;
  if (cmd === "education") return <EducationOutput />;
  if (cmd === "contact") return <ContactOutput />;
  if (cmd === "github") {
    if (typeof window !== "undefined") window.open(profile.socials.github, "_blank");
    return <p className="text-neutral-400">Ouverture de github.com/{profile.githubUsername}…</p>;
  }
  if (cmd === "sudo hire-me") {
    return (
      <p className="text-amber-400">
        Permission accordée. Envoie un email à {profile.email} — réponse rapide garantie ⚡
      </p>
    );
  }
  if (cmd === "date") return <p>{new Date().toLocaleString("fr-FR")}</p>;

  return (
    <p className="text-red-400">
      command not found: {raw}. Tapez <span className="text-emerald-400">help</span>.
    </p>
  );
}

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { type: "output", content: <Welcome />, key: makeKey() },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  function submit() {
    const cmd = value;
    if (cmd.trim().toLowerCase() === "clear") {
      setLines([]);
      setValue("");
      setHistory((h) => [...h, cmd]);
      setHistoryIndex(null);
      return;
    }

    const output = runCommand(cmd);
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
