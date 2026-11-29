"use client";

import { Job } from "@/types/jobs";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ApplyButton({ job }: { job: Job }) {
  const router = useRouter();

  const handleClick = () => {
    const params = new URLSearchParams({
      id: String(job.id),
      title: job.title ?? "",
      company: job.company?.name ?? "",
      location: job.location ?? "",
    });

    router.push(`/jobSeeker/application?${params.toString()}`);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-2xl bg-linear-to-r from-violet-600 via-indigo-600 to-violet-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-600/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-500/25 active:translate-y-0 active:scale-[0.98]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />

      <span className="relative">Apply for this job</span>

      <span className="relative flex size-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
        <ArrowRight className="size-4" />
      </span>
    </button>
  );
}