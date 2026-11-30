import { LEVEL } from "@/lib/status";
import type { Level } from "@/lib/types";

export default function StatusBadge({ level }: { level: Level }) {
  const l = LEVEL[level];
  return (
    <span className={`badge ${level}`}>
      <span aria-hidden="true">{l.icon}</span>
      {l.text}
    </span>
  );
}