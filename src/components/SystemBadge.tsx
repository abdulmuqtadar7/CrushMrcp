import type { System } from "@/lib/types";
import { SYSTEM_COLORS } from "@/lib/utils";

export function SystemBadge({ system, size = "sm" }: { system: System; size?: "sm" | "md" }) {
  const cls = size === "md" ? "text-sm px-3 py-1" : "text-[11px] px-2 py-0.5";
  return (
    <span
      className={`inline-flex items-center rounded-full font-medium text-white bg-gradient-to-br ${SYSTEM_COLORS[system]} ${cls}`}
    >
      {system}
    </span>
  );
}
