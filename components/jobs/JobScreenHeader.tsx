import AvailableJobs from "./AvailableJobs";
import { BriefcaseBusiness, Sparkles } from "lucide-react";

export default function JobScreenHeader() {
  return (
    <section className="relative isolate overflow-hidden py-6 sm:py-10">
      <div className="relative mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col gap-6 border-b border-violet-100/80 pb-7 dark:border-violet-900/30 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-200/70 bg-white/75 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-violet-700 shadow-sm dark:border-violet-400/20 dark:bg-violet-950/30 dark:text-violet-300">
              <Sparkles className="size-3.5 text-violet-600 dark:text-violet-400" />
              <span>Career Opportunities</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden size-11 shrink-0 items-center justify-center rounded-2xl border border-violet-100 bg-violet-50 text-violet-600 shadow-sm dark:border-violet-900/40 dark:bg-violet-950/30 dark:text-violet-300 sm:flex">
                <BriefcaseBusiness className="size-5" />
              </div>

              <h1 className="text-4xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 dark:text-white sm:text-5xl">
                Find your next{" "}
                <span className="bg-linear-to-r from-violet-700 via-fuchsia-600 to-indigo-500 bg-clip-text text-transparent dark:from-violet-300 dark:via-fuchsia-300 dark:to-indigo-300">
                  opportunity
                </span>
              </h1>
            </div>

            <p className="max-w-2xl text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
              Search open positions across different departments, experience
              levels, and locations to find the role that fits your career
              goals.
            </p>
          </div>

          <div className="hidden shrink-0 items-center gap-3 rounded-2xl border border-violet-100/80 bg-white/75 px-4 py-3 shadow-sm shadow-violet-950/[0.03] backdrop-blur-xl dark:border-violet-900/30 dark:bg-[#110e1d]/70 md:flex">
            <div className="flex size-10 items-center justify-center rounded-xl bg-violet-100/80 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
              <BriefcaseBusiness className="size-4" />
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Explore
              </p>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                Open Positions
              </p>
            </div>
          </div>
        </div>

        <div>
          <AvailableJobs />
        </div>
      </div>
    </section>
  );
}
