import DashboardHeader from "@/components/dashboard/JobSeeker/DashboardHeader";
import DashboardStats from "@/components/dashboard/JobSeeker/DashboardStats";
import InterviewsStatus from "@/components/dashboard/JobSeeker/InterviewsStatus";
import CertificatesCompleteCard from "@/components/dashboard/JobSeeker/profileOptimization/certificates/CertificatesCompleteCard";
import JobSeekerProfileOptimization from "@/components/dashboard/JobSeeker/profileOptimization/skills/JobSeekerProfileOptimization";
import UserApplicationsList from "@/components/dashboard/JobSeeker/UserApplicationList";

export default function Dashboard() {
  return (
    <main className="relative isolate min-h-screen overflow-clip bg-[#faf9ff] text-slate-900 selection:bg-violet-500/20 selection:text-violet-950 dark:bg-[#0b0915] dark:text-slate-100 dark:selection:text-violet-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 top-52 size-90 rounded-full bg-fuchsia-200/30 blur-[110px] dark:bg-fuchsia-500/5" />
      </div>
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8 my-10">
        <DashboardHeader />

        <JobSeekerProfileOptimization />
        <CertificatesCompleteCard />
        <section className="space-y-8">
          <DashboardStats />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-8 lg:col-span-7 xl:col-span-8">
              <UserApplicationsList />
            </div>

            <div className="space-y-8 lg:sticky lg:top-8 lg:col-span-5 xl:col-span-4">
              <InterviewsStatus />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
