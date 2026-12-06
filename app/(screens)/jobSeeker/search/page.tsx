import { JobSearchHeader } from "@/components/search/JobSearchHeader";
import { JobSearchPanel } from "@/components/search/JobSearchPanel";

export default function SearchPage() {
  return (
    <main className="relative isolate min-h-screen overflow-clip bg-[#faf9ff] text-slate-900 selection:bg-violet-500/20 selection:text-violet-950 dark:bg-[#0b0915] dark:text-slate-100 dark:selection:text-violet-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 top-52 size-90 rounded-full bg-fuchsia-200/30 blur-[110px] dark:bg-fuchsia-500/5" />
      </div>
      <div className="container px-4 pb-10 pt-8 sm:px-6 sm:pt-10 lg:px-8 ">
        <JobSearchHeader />
      </div>
      <div className="relative mx-auto max-w-7xl">
        <div className="my-10 pb-10 rounded-[28px] border border-white/80 bg-white/80 p-3 shadow backdrop-blur-xl sm:p-5 dark:border-white/10 dark:bg-slate-950/70 dark:shadow-black/20">
          <JobSearchPanel />
        </div>
      </div>
    </main>
  );
}
