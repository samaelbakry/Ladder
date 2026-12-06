"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useFetch } from "@/hooks/useFetch";
import {
  formatSalary,
  formattedDate
} from "@/lib/helpers";
import { getUserApplications } from "@/services/application";
import { useAppSelector } from "@/store/hooks/redux-hooks";
import { selectedUser } from "@/store/slices/authSlice";
import { Job } from "@/types/jobs";
import {
  ArrowUpRight,
  Banknote,
  BriefcaseBusiness,
  Building2,
  Check,
  Clock3,
  MapPin,
} from "lucide-react";
import { useRouter } from "next/navigation";
import DialogButtonTrigger from "../ui/DialogButtonTrigger";
import DeleteJobButton from "./DeleteJobButton";
import JobFormDialog from "./JobFormDialog";
import SaveJobs from "./SaveJobs";

export default function JobCard({ job }: { job: Job }) {
  const user = useAppSelector(selectedUser);
  const role = user?.role;
  const userId = user?.id;

  const { data: applications } = useFetch({
    queryKey: ["applications", userId],
    queryFn: () => getUserApplications(userId!),
    enabled: !!userId && role !== "employer",
  });

  const isApplied = Boolean(applications?.some((app) => app.job_id === job.id));

  const activeCompanyId = useAppSelector(
    (state) => state.activeCompany.activeCompanyId,
  );

  const isEmployer = role === "employer";
  const canManageJob =
    isEmployer && !!activeCompanyId && job.company_id === activeCompanyId;

  const navigate = useRouter();

  const handleCardClick = () => {
    if (!isEmployer) {
      navigate.push(`/jobSeeker/jobs/${job.id}`);
    }
  };

  return (
    <Card
      onClick={handleCardClick}
      className={`group relative w-full cursor-pointer overflow-hidden rounded-[26px] border p-0 transition-all duration-300 ${
        isApplied
          ? "border-emerald-200/90 bg-emerald-50/25 shadow-[0_6px_24px_-10px_rgba(16,185,129,0.18)] hover:-translate-y-0.5 hover:border-emerald-300/90 dark:border-emerald-900/60 dark:bg-emerald-950/15 dark:shadow-none"
          : "border-slate-200/85 bg-white shadow-[0_6px_24px_-12px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 hover:border-violet-200/90 hover:shadow-[0_14px_30px_-14px_rgba(109,40,217,0.14)] dark:border-slate-800/90 dark:bg-slate-950 dark:shadow-none dark:hover:border-violet-500/30"
      }`}
    >
      {isEmployer ? (
        <div className="flex h-full flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex items-start justify-between gap-3.5">
              <div className="flex min-w-0 items-start gap-3.5">
                <div
                  className={`flex size-11 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300 ${
                    isApplied
                      ? "bg-emerald-100/80 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                      : "bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white dark:bg-violet-500/10 dark:text-violet-300 dark:group-hover:bg-violet-500 dark:group-hover:text-white"
                  }`}
                >
                  <Building2 size={20} strokeWidth={1.8} />
                </div>

                <div className="min-w-0">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2">
                    <Badge
                      variant="outline"
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        job.status === "open"
                          ? "border-emerald-200/80 bg-emerald-50/90 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-300"
                          : "border-slate-200 bg-slate-100/80 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
                      }`}
                    >
                      <span
                        className={`mr-1.5 inline-block size-1.5 rounded-full ${
                          job.status === "open"
                            ? "bg-emerald-500"
                            : "bg-slate-400"
                        }`}
                      />
                      {job.status ?? "draft"}
                    </Badge>

                    <span className="text-xs text-slate-400 dark:text-slate-500">
                      Posted {formattedDate(job.created_at)}
                    </span>
                  </div>

                  <h3 className="line-clamp-2 text-base font-semibold leading-snug tracking-tight text-slate-900 sm:text-lg dark:text-white">
                    {job.title ?? "Untitled Position"}
                  </h3>
                </div>
              </div>

              <div
                className="flex shrink-0 items-center gap-1.5"
                onClick={(event) => event.stopPropagation()}
              >
                {canManageJob ? (
                  <>
                    <DialogButtonTrigger
                      Component={JobFormDialog}
                      edit
                      componentProps={{
                        mode: "edit" as const,
                        job,
                      }}
                      title="Edit job Post"
                    />
                    <DeleteJobButton jobId={job.id} />
                  </>
                ) : (
                  <div className="flex size-9 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/70 text-slate-400 transition-colors group-hover:border-violet-200 group-hover:bg-violet-50 group-hover:text-violet-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-500 dark:group-hover:border-violet-500/30 dark:group-hover:text-violet-300">
                    <ArrowUpRight size={16} />
                  </div>
                )}
              </div>
            </div>

            <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {job.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-300">
              {job.location && (
                <span className="inline-flex max-w-full items-center gap-1.5 rounded-xl bg-slate-100/80 px-2.5 py-1.5 font-medium dark:bg-slate-900/90">
                  <MapPin
                    size={13}
                    className="shrink-0 text-violet-500 dark:text-violet-400"
                  />
                  <span className="truncate">{job.location}</span>
                </span>
              )}

              {job.employment_type && (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100/80 px-2.5 py-1.5 font-medium dark:bg-slate-900/90">
                  <BriefcaseBusiness
                    size={13}
                    className="shrink-0 text-violet-500 dark:text-violet-400"
                  />
                  {job.employment_type}
                </span>
              )}

              {job.experience_level && (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100/80 px-2.5 py-1.5 font-medium dark:bg-slate-900/90">
                  <Clock3
                    size={13}
                    className="shrink-0 text-violet-500 dark:text-violet-400"
                  />
                  {job.experience_level}
                </span>
              )}
            </div>
          </div>
          <div className="mt-5 rounded-2xl border border-slate-200/70 bg-slate-50/75 px-4 py-3.5 dark:border-slate-800/80 dark:bg-slate-900/55">
            <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <Banknote
                size={14}
                className="shrink-0 text-emerald-600 dark:text-emerald-400"
              />
              <span>Monthly compensation</span>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span
                title={formatSalary(job.salary_min)}
                className="max-w-full truncate text-base font-bold tabular-nums tracking-tight text-slate-900 sm:text-lg dark:text-white"
              >
                {formatSalary(job.salary_min)}
              </span>
              <span className="shrink-0 text-xs font-medium text-slate-400 dark:text-slate-500">
                to
              </span>
              <span
                title={formatSalary(job.salary_max)}
                className="max-w-full truncate text-base font-bold tabular-nums tracking-tight text-slate-900 sm:text-lg dark:text-white"
              >
                {formatSalary(job.salary_max)}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex h-full flex-col justify-between">
          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3.5">
              <div className="flex min-w-0 items-start gap-3.5">
                <div
                  className={`flex size-11 shrink-0 items-center justify-center rounded-2xl ${
                    isApplied
                      ? "bg-emerald-100/80 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                      : "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300"
                  }`}
                >
                  <Building2 size={20} strokeWidth={1.8} />
                </div>

                <div className="min-w-0">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        job.status === "open"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-400"
                      }`}
                    >
                      <span
                        className={`size-1.5 rounded-full ${
                          job.status === "open"
                            ? "bg-emerald-500"
                            : "bg-slate-400"
                        }`}
                      />
                      {job.status ?? "draft"}
                    </span>

                    {isApplied && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-0.5 text-[11px] font-medium text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                        <Check size={11} />
                        Applied
                      </span>
                    )}

                    <span className="text-xs text-slate-400 dark:text-slate-500">
                      Posted {formattedDate(job.created_at)}
                    </span>
                  </div>

                  <h3 className="line-clamp-2 text-base font-semibold leading-snug tracking-tight text-slate-900 sm:text-lg dark:text-white">
                    {job.title ?? "Untitled Position"}
                  </h3>
                </div>
              </div>

              <div
                className="shrink-0"
                onClick={(event) => event.stopPropagation()}
              >
                <SaveJobs jobId={job.id} />
              </div>
            </div>

            <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {job.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-300">
              {job.location && (
                <span className="inline-flex max-w-full items-center gap-1.5 rounded-xl bg-slate-100/80 px-2.5 py-1.5 font-medium dark:bg-slate-900/90">
                  <MapPin
                    size={13}
                    className="shrink-0 text-violet-500 dark:text-violet-400"
                  />
                  <span className="truncate">{job.location}</span>
                </span>
              )}

              {job.employment_type && (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100/80 px-2.5 py-1.5 font-medium dark:bg-slate-900/90">
                  <BriefcaseBusiness
                    size={13}
                    className="shrink-0 text-violet-500 dark:text-violet-400"
                  />
                  {job.employment_type}
                </span>
              )}

              {job.experience_level && (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100/80 px-2.5 py-1.5 font-medium dark:bg-slate-900/90">
                  <Clock3
                    size={13}
                    className="shrink-0 text-violet-500 dark:text-violet-400"
                  />
                  {job.experience_level}
                </span>
              )}
            </div>
          </div>

          <div
            className={`border-t px-5 py-4 sm:px-6 ${
              isApplied
                ? "border-emerald-200/70 bg-emerald-50/45 dark:border-emerald-900/50 dark:bg-emerald-950/20"
                : "border-slate-200/70 bg-slate-50/75 dark:border-slate-800/80 dark:bg-slate-900/50"
            }`}
          >
            <div className="mt-5 rounded-2xl border border-slate-200/70 bg-slate-50/75 px-4 py-3.5 dark:border-slate-800/80 dark:bg-slate-900/55">
              <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <Banknote
                  size={14}
                  className="shrink-0 text-emerald-600 dark:text-emerald-400"
                />
                <span>Monthly salary</span>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span
                  title={formatSalary(job.salary_min)}
                  className="max-w-full truncate text-base font-bold tabular-nums tracking-tight text-slate-900 sm:text-lg dark:text-white"
                >
                  {formatSalary(job.salary_min)}
                </span>
                <span className="shrink-0 text-xs font-medium text-slate-400 dark:text-slate-500">
                  to
                </span>
                <span
                  title={formatSalary(job.salary_max)}
                  className="max-w-full truncate text-base font-bold tabular-nums tracking-tight text-slate-900 sm:text-lg dark:text-white"
                >
                  {formatSalary(job.salary_max)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
