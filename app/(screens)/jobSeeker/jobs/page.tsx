import AvailableJobs from "@/components/jobs/AvailableJobs";
import JobScreenHeader from "@/components/jobs/JobScreenHeader";

export default function Jobs() {
  return (
    <main className="relative isolate min-h-screen overflow-clip bg-[#faf9ff] text-slate-900 selection:bg-violet-500/20 selection:text-violet-950 dark:bg-[#0b0915] dark:text-slate-100 dark:selection:text-violet-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 top-52 size-90 rounded-full bg-fuchsia-200/30 blur-[110px] dark:bg-fuchsia-500/5" />
      </div>
      <div className="container px-4 pb-20 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        <JobScreenHeader />
      </div>
      <div className="relative mx-auto max-w-7xl space-y-8">
        <div>
          <AvailableJobs />
        </div>
      </div>
    </main>
  );
}
