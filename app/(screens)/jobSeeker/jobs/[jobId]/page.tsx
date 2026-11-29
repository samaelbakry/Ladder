import ApplyButton from "@/components/jobs/ApplyButton";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatSalary, formattedDate } from "@/lib/helpers";
import { getJobDetails } from "@/services/jobs";
import {
  ArrowUpRight,
  Award,
  Banknote,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ExternalLink,
  Globe,
  MapPin,
  Sparkles
} from "lucide-react";
import Link from "next/link";

type Props = {
  params: Promise<{ jobId: string }>;
};

export default async function JobDetails({ params }: Props) {
  const { jobId } = await params;
  const job = await getJobDetails(jobId);

  const salaryMin = formatSalary(job?.salary_min);
  const salaryMax = formatSalary(job?.salary_max);

  const details = [
    {
      label: "Employment type",
      value: job?.employment_type,
      icon: BriefcaseBusiness,
    },
    {
      label: "Experience level",
      value: job?.experience_level,
      icon: Award,
    },
    {
      label: "Location",
      value: job?.location,
      icon: MapPin,
    },
    {
      label: "Salary range",
      value: `${salaryMin} – ${salaryMax}`,
      icon: Banknote,
    },
  ];

  return (
    <main className="min-h-screen bg-[#faf9ff] px-4 py-8 text-slate-900 sm:px-6 sm:py-12 lg:px-8 dark:bg-[#0b0a12] dark:text-white">
      <div className="mx-auto max-w-7xl space-y-6 sm:space-y-8">
        <section className="relative overflow-hidden rounded-[2rem] border border-violet-100 bg-white shadow-sm dark:border-violet-400/10 dark:bg-[#12111c]">
          <div className="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full bg-violet-200/40 blur-3xl dark:bg-violet-600/10" />

          <div className="relative p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-7">
              <div className="flex flex-wrap items-center gap-2.5">
                {job?.company?.id && (
                  <Link
                    href={`/companies/${job.company.id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1.5 text-sm font-semibold text-violet-700 transition hover:bg-violet-100 dark:bg-violet-400/10 dark:text-violet-300 dark:hover:bg-violet-400/15"
                  >
                    <Building2 size={15} />
                    {job.company.name ?? "Company"}
                    <ArrowUpRight size={13} />
                  </Link>
                )}

                <Badge
                  variant="outline"
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${
                    job?.status === "open"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300"
                      : "border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  <span
                    className={`mr-1.5 size-1.5 rounded-full ${
                      job?.status === "open" ? "bg-emerald-500" : "bg-slate-400"
                    }`}
                  />
                  {job?.status ?? "Open"}
                </Badge>
              </div>

              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
                    Your next opportunity
                  </p>

                  <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
                    {job?.title ?? "Untitled Position"}
                  </h1>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
                    Explore the role, learn about the company, and see whether
                    this opportunity is the right next step for you.
                  </p>
                </div>

                <div className="shrink-0">
                  <ApplyButton job={job} />
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 border-t border-slate-100 pt-6 dark:border-slate-800">
                {job?.location && (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
                    <MapPin size={15} className="text-violet-600 dark:text-violet-400" />
                    {job.location}
                  </span>
                )}

                {job?.employment_type && (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
                    <BriefcaseBusiness size={15} className="text-violet-600 dark:text-violet-400" />
                    {job.employment_type}
                  </span>
                )}

                {job?.experience_level && (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
                    <Award size={15} className="text-violet-600 dark:text-violet-400" />
                    {job.experience_level}
                  </span>
                )}

                {job?.created_at && (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
                    <CalendarDays size={15} className="text-violet-600 dark:text-violet-400" />
                    Posted {formattedDate(job.created_at)}
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">
          <div className="space-y-6">
            <Card className="overflow-hidden rounded-[1.75rem] border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-[#12111c]">
              <CardHeader className="border-b border-slate-100 px-6 py-5 sm:px-8 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">
                    <Sparkles size={19} />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold text-slate-900 dark:text-white">
                      About this role
                    </CardTitle>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      What you should know about the opportunity
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="px-6 py-6 sm:px-8 sm:py-8">
                <p className="whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base sm:leading-8 dark:text-slate-300">
                  {job?.description || "No description has been added for this role yet."}
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden rounded-[1.75rem] border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-[#12111c]">
              <CardHeader className="border-b border-slate-100 px-6 py-5 sm:px-8 dark:border-slate-800">
                <CardTitle className="text-lg font-bold text-slate-900 dark:text-white">
                  Role overview
                </CardTitle>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Key details at a glance
                </p>
              </CardHeader>

              <CardContent className="grid gap-3 p-5 sm:grid-cols-2 sm:p-6">
                {details.map(({ label, value, icon: Icon }) => (
                  <div
                    key={label}
                    className="flex min-w-0 items-start gap-3.5 rounded-2xl border border-slate-100 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/50"
                  >
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm dark:bg-slate-800 dark:text-violet-300">
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {label}
                      </p>
                      <p className="mt-1 break-words text-sm font-semibold text-slate-900 dark:text-white">
                        {value || "Not specified"}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-8">
            <Card className="relative overflow-hidden rounded-[1.75rem] border-violet-200/70 bg-white shadow-sm dark:border-violet-400/15 dark:bg-[#12111c]">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-600 to-fuchsia-500" />

              <CardContent className="p-6">
                <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-violet-700 dark:text-violet-300">
                  <Banknote size={16} />
                  Salary range
                </div>

                <p className="break-words text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                  {salaryMin}
                  <span className="mx-2 text-base font-medium text-slate-400">
                    –
                  </span>
                  {salaryMax}
                </p>

                <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Compensation range listed for this position
                </p>

                <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
                  <ApplyButton job={job} />
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden rounded-[1.75rem] border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-[#12111c]">
              <CardHeader className="border-b border-slate-100 p-5 dark:border-slate-800">
                <div className="flex items-center gap-3.5">
                  <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-violet-100 bg-violet-50 text-lg font-bold text-violet-700 dark:border-violet-400/15 dark:bg-violet-400/10 dark:text-violet-300">
                    {job?.company?.logo_url ? (
                      <img
                        src={job.company.logo_url}
                        alt={job.company.name ?? "Company logo"}
                        className="size-full object-cover"
                      />
                    ) : (
                      job?.company?.name?.charAt(0) ?? "C"
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="mb-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      About the company
                    </p>
                    {job?.company?.id ? (
                      <Link
                        href={`/companies/${job.company.id}`}
                        className="group inline-flex max-w-full items-center gap-1.5"
                      >
                        <h2 className="truncate font-bold text-slate-900 transition-colors group-hover:text-violet-700 dark:text-white dark:group-hover:text-violet-300">
                          {job.company.name ?? "Company"}
                        </h2>
                        <ArrowUpRight
                          size={14}
                          className="shrink-0 text-slate-400"
                        />
                      </Link>
                    ) : (
                      <h2 className="truncate font-bold text-slate-900 dark:text-white">
                        {job?.company?.name ?? "Company"}
                      </h2>
                    )}
                    <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
                      {job?.company?.industry ?? "Industry not specified"}
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 p-5">
                <div className="flex items-start gap-3">
                  <Building2
                    size={16}
                    className="mt-0.5 shrink-0 text-violet-600 dark:text-violet-400"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Industry
                    </p>
                    <p className="mt-1 break-words text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {job?.company?.industry ?? "Not specified"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-violet-600 dark:text-violet-400"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Headquarters
                    </p>
                    <p className="mt-1 break-words text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {job?.company?.location ?? "Not specified"}
                    </p>
                  </div>
                </div>

                {job?.company?.website && (
                  <Link
                    href={job.company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-violet-400/30 dark:hover:bg-violet-400/5 dark:hover:text-violet-300"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Globe size={16} />
                      Company website
                    </span>
                    <ExternalLink size={15} className="text-slate-400" />
                  </Link>
                )}
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </main>
  );
}