"use client";

import { SlidersHorizontal } from "lucide-react";

const filterList = [
  { label: "Remote", value: "remote" },
  { label: "React / Next.js", value: "react" },
  { label: "Full Time", value: "full-time" },
  { label: "Senior Engineer", value: "senior" },
];

export default function JobFilter({
  filter,
  onFilterChange,
}: {
  filter: string;
  onFilterChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <SlidersHorizontal className="size-3.5" />
        Quick filters
      </span>

      {filterList.map((item) => {
        const isActive = filter === item.value;

        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onFilterChange(item.value)}
            className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-all ${
              isActive
                ? "border-violet-600 bg-violet-700 text-white shadow-sm shadow-violet-900/15 dark:border-violet-400 dark:bg-violet-400 dark:text-slate-950"
                : "border-slate-200 bg-white/70 text-slate-600 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-violet-400/40 dark:hover:bg-violet-400/10 dark:hover:text-violet-300"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}