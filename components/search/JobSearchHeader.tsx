import { Badge } from "@/components/ui/badge";
import { BriefcaseBusiness, Sparkles } from "lucide-react";
import { JobSearchPanel } from "./JobSearchPanel";

export function JobSearchHeader() {
  return (
    <section className="isolate overflow-hidden pt-10 sm:pt-14 lg:pt-16">
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Badge className="gap-2 rounded-full border border-violet-200/70 bg-white/80 px-3 py-1.5 text-xs font-semibold text-violet-700 shadow-sm hover:bg-white dark:border-violet-400/20 dark:bg-slate-900/80 dark:text-violet-300 dark:hover:bg-slate-900">
            <Sparkles className="size-3.5" />
            Your next chapter starts here
          </Badge>

          <div className="hidden items-center gap-2 text-xs font-medium text-slate-400 sm:flex dark:text-slate-500">
            <span className="size-2 rounded-full bg-emerald-500" />
            New opportunities added weekly
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-end">
          <div className="max-w-4xl">
            <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
              <BriefcaseBusiness className="size-4" />
              <span>Find your next opportunity</span>
            </div>

            <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-7xl dark:text-white">
              Work that moves
              <span className="block bg-linear-to-r from-violet-700 via-fuchsia-600 to-indigo-500 bg-clip-text pb-2 text-transparent dark:from-violet-300 dark:via-fuchsia-300 dark:to-indigo-300">
                you forward.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg dark:text-slate-400">
              Explore opportunities that match your skills, your ambitions, and
              the way you want to work.
            </p>
          </div>

          <div className="hidden rounded-3xl border border-white/80 bg-white/70 p-5 shadow-sm shadow-violet-950/5 backdrop-blur-xl lg:block dark:border-white/10 dark:bg-white/[0.03]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
              Make your next move
            </p>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Find a role
              <br />
              that fits you.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm text-violet-700 dark:text-violet-300">
              <span className="size-2 rounded-full bg-violet-500" />
              Search by role, skill, or location
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-[28px] border border-white/80 bg-white/80 p-3 shadow-[0_24px_80px_-40px_rgba(91,33,182,0.3)] backdrop-blur-xl sm:p-5 dark:border-white/10 dark:bg-slate-950/70 dark:shadow-black/20">
          <JobSearchPanel />
        </div>
      </div>
    </section>
  );
}
