import { getTechIcon } from "@/lib/tech-icons";

export function TechTag({ label }: { label: string }) {
  const Icon = getTechIcon(label);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/5 px-2.5 py-1 font-mono text-xs text-neutral-600 dark:bg-white/10 dark:text-neutral-300">
      {/* eslint-disable-next-line react-hooks/static-components -- Icon is a stable lookup from a static table, never created at render time */}
      {Icon && <Icon size={12} color="default" />}
      {label}
    </span>
  );
}
