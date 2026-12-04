import DashboardHeader from "@/components/dashboard/JobSeeker/DashboardHeader";
import DashboardStats from "@/components/dashboard/JobSeeker/DashboardStats";
import InterviewsStatus from "@/components/dashboard/JobSeeker/InterviewsStatus";
import CertificatesCompleteCard from "@/components/dashboard/JobSeeker/profileOptimization/certificates/CertificatesCompleteCard";
import JobSeekerProfileOptimization from "@/components/dashboard/JobSeeker/profileOptimization/skills/JobSeekerProfileOptimization";
import UserApplicationsList from "@/components/dashboard/JobSeeker/UserApplicationList";

export default function Dashboard() {
  return (
    <main className="relative isolate min-h-screen bg-[#faf9ff] text-slate-900 lg:pl-20 selection:bg-violet-500/20 selection:text-violet-950 dark:bg-[#0b0915] dark:text-slate-100 dark:selection:text-violet-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 top-52 size-90 rounded-full bg-fuchsia-200/30 blur-[110px] dark:bg-fuchsia-500/5" />
      </div>
      <div className="mx-auto w-full max-w-[1600px] space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-1">
        <DashboardHeader />

        <section
          aria-label="Profile optimization"
          className="grid grid-cols-1 gap-6 xl:grid-cols-12"
        >
          <div className="min-w-0 xl:col-span-8">
            <JobSeekerProfileOptimization />
          </div>

          <div className="min-w-0 xl:col-span-4">
            <CertificatesCompleteCard />
          </div>
        </section>

        <section aria-label="Dashboard statistics" className="min-w-0">
          <DashboardStats />
        </section>

        <section
          aria-label="Applications and interviews"
          className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12"
        >
          <div className="min-w-0 xl:col-span-8">
            <UserApplicationsList />
          </div>

          <div className="min-w-0 xl:col-span-4 xl:sticky xl:top-8">
            <InterviewsStatus />
          </div>
        </section>
      </div>
    </main>
  );
}
