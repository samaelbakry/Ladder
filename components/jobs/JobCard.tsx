"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useFetch } from "@/hooks/useFetch";
import { formatSalary, formattedDate } from "@/lib/helpers";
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
import WithdrawButton from "./WithdrawButton";

export default function JobCard({ job }: { job: Job }) {
  const user = useAppSelector(selectedUser);
  const role = user?.role;
  const userId = user?.id;

  const { data: applications } = useFetch({
    queryKey: ["applications", userId],
    queryFn: () => getUserApplications(userId!),
    enabled: !!userId && role !== "employer",
  });

  const isApplied = Boolean(
    applications?.some((app) => app.job_id === job.id),
  );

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
      className={`group relative w-full cursor-pointer overflow-hidden border p-0 transition-all duration-300 ${
        isEmployer
          ? `rounded-3xl shadow-sm ${
              isApplied
                ? "border-emerald-200/80 bg-emerald-50/30 dark:border-emerald-900/50 dark:bg-emerald-950/10"
                : "border-slate-200/80 bg-white hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-950/4 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-violet-400/30 dark:hover:shadow-black/20"
            }`
          : `rounded-3xl shadow-sm ${
              isApplied
                ? "border-emerald-200/80 bg-white dark:border-emerald-900/50 dark:bg-slate-950"
                : "border-slate-200/80 bg-white hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-950/5 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-violet-400/30 dark:hover:shadow-black/20"
            }`
      }`}
    >
      {isEmployer ? (
        <>
          <div
            className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
              isApplied
                ? "bg-emerald-500"
                : "bg-linear-to-r from-violet-600 to-indigo-500"
            }`}
          />

          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-700 transition-colors duration-300 group-hover:bg-violet-600 group-hover:text-white dark:bg-violet-400/10 dark:text-violet-300 dark:group-hover:bg-violet-500 dark:group-hover:text-white">
                  <Building2 size={22} strokeWidth={1.7} />
                </div>

                <div className="min-w-0">
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-400">
                    Career opportunity
                  </p>
                  <h3 className="line-clamp-2 text-base font-bold tracking-tight text-slate-900 sm:text-lg dark:text-white">
                    {job.title ?? "Untitled Position"}
                  </h3>
                </div>
              </div>

              <div
                className="flex shrink-0 items-center gap-2"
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
                  <div className="flex size-9 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all group-hover:border-violet-200 group-hover:text-violet-600 dark:border-slate-800 dark:text-slate-500 dark:group-hover:border-violet-400/30 dark:group-hover:text-violet-300">
                    <ArrowUpRight size={17} />
                  </div>
                )}
              </div>
            </div>

            <p className="mt-5 line-clamp-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              {job.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 text-xs font-medium text-slate-500 dark:text-slate-400">
              {job.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin
                    size={14}
                    className="text-violet-500 dark:text-violet-400"
                  />
                  {job.location}
                </span>
              )}

              {job.employment_type && (
                <span className="inline-flex items-center gap-1.5">
                  <BriefcaseBusiness
                    size={14}
                    className="text-violet-500 dark:text-violet-400"
                  />
                  {job.employment_type}
                </span>
              )}

              {job.experience_level && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock3
                    size={14}
                    className="text-violet-500 dark:text-violet-400"
                  />
                  {job.experience_level}
                </span>
              )}
            </div>

            <div className="my-6 h-px bg-slate-100 dark:bg-slate-800" />

            <div className="min-w-0">
              <div className="mb-2 flex items-center gap-2">
                <Banknote
                  size={15}
                  className="text-emerald-600 dark:text-emerald-400"
                />
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400 dark:text-slate-500">
                  Monthly compensation
                </span>
              </div>

              <p className="break-words text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                {formatSalary(job.salary_min)}
                <span className="mx-2 text-sm font-normal text-slate-300 dark:text-slate-600">
                  —
                </span>
                {formatSalary(job.salary_max)}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Badge
                  variant="outline"
                  className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                    job.status === "open"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-400"
                      : "border-slate-200 bg-slate-100 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
                  }`}
                >
                  <span
                    className={`mr-1.5 inline-block size-1.5 rounded-full ${
                      job.status === "open" ? "bg-emerald-500" : "bg-slate-400"
                    }`}
                  />
                  {job.status ?? "draft"}
                </Badge>

                <span className="text-[10px] text-slate-400 dark:text-slate-500">
                  Posted {formattedDate(job.created_at)}
                </span>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div
            aria-hidden
            className={`absolute inset-y-0 left-0 w-1 ${
              isApplied
                ? "bg-emerald-500"
                : "bg-linear-to-b from-violet-600 via-violet-500 to-indigo-500"
            }`}
          />

          <div className="p-5 pl-6 sm:p-6 sm:pl-7">
            <div className="flex items-start gap-3.5">
              <div
                className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${
                  isApplied
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400"
                    : "bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300"
                }`}
              >
                <Building2 size={21} strokeWidth={1.7} />
              </div>

              <div className="min-w-0 flex-1 pt-0.5">
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      job.status === "open"
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400"
                        : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                    }`}
                  >
                    <span
                      className={`size-1.5 rounded-full ${
                        job.status === "open" ? "bg-emerald-500" : "bg-slate-400"
                      }`}
                    />
                    {job.status ?? "draft"}
                  </span>

                  {isApplied && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">
                      <Check size={11} />
                      Applied
                    </span>
                  )}
                </div>

                <h3 className="line-clamp-2 text-base font-bold leading-snug tracking-tight text-slate-900 sm:text-lg dark:text-white">
                  {job.title ?? "Untitled Position"}
                </h3>

                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  Posted {formattedDate(job.created_at)}
                </p>
              </div>

              <div
                className="shrink-0"
                onClick={(event) => event.stopPropagation()}
              >
                <SaveJobs jobId={job.id} />
              </div>
            </div>

            <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
              {job.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {job.location && (
                <span className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                  <MapPin
                    size={13}
                    className="shrink-0 text-violet-500 dark:text-violet-400"
                  />
                  <span className="truncate">{job.location}</span>
                </span>
              )}

              {job.employment_type && (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                  <BriefcaseBusiness
                    size={13}
                    className="shrink-0 text-violet-500 dark:text-violet-400"
                  />
                  {job.employment_type}
                </span>
              )}

              {job.experience_level && (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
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
            className={`border-t px-5 py-4 sm:px-6 sm:pl-7 ${
              isApplied
                ? "border-emerald-100/80 bg-emerald-50/40 dark:border-emerald-900/40 dark:bg-emerald-950/15"
                : "border-slate-100 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/40"
            }`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <Banknote
                    size={14}
                    className="text-violet-600 dark:text-violet-400"
                  />
                  Monthly salary
                </div>

                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <p className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-white">
                    {formatSalary(job.salary_min)}
                  </p>

                  <span className="text-sm text-slate-400 dark:text-slate-500">
                    to
                  </span>

                  <p className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-white">
                    {formatSalary(job.salary_max)}
                  </p>
                </div>
              </div>

              <div
                className="flex w-full items-center gap-2 sm:w-auto"
                onClick={(event) => event.stopPropagation()}
              >
                <Button
                  disabled={isApplied}
                  onClick={handleCardClick}
                  className={`h-11 flex-1 rounded-xl px-5 text-sm font-semibold transition-all sm:flex-none ${
                    isApplied
                      ? "cursor-default bg-emerald-600 text-white opacity-100 hover:bg-emerald-600 dark:bg-emerald-700 dark:hover:bg-emerald-700"
                      : "bg-violet-600 text-white shadow-sm shadow-violet-600/15 hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-400 dark:hover:text-slate-950"
                  }`}
                >
                  {isApplied ? (
                    <>
                      <Check size={15} className="mr-1.5" />
                      Applied
                    </>
                  ) : (
                    <>
                      View job
                      <ArrowUpRight size={15} className="ml-1.5" />
                    </>
                  )}
                </Button>

                {isApplied && userId && (
                  <WithdrawButton userId={userId} jobId={job.id} />
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </Card>
  );
}