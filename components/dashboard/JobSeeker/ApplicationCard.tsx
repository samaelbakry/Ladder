import { getStatusBadge } from "@/constants/constants";
import { formattedDate } from "@/lib/helpers";
import { ApplicationWithDetails } from "@/types/applications";
import {
  Building2,
  Calendar,
  MapPin,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

export default function ApplicationCard({
  app,
}: {
  app: ApplicationWithDetails;
}) {
  const statusConfig = getStatusBadge(app?.status);
  const StatusIcon = statusConfig.icon;
  const company = app.job?.company;

  return (
    <Link
      href={`/jobSeeker/jobs/${app.job?.id}`}
      className="group relative flex flex-col gap-4 rounded-2xl px-2 py-4 transition-all duration-200 hover:bg-violet-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:hover:bg-violet-400/5 sm:flex-row sm:items-center sm:justify-between sm:px-3"
    >
      <div className="flex min-w-0 items-center gap-4">
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50 shadow-sm transition-all duration-200 group-hover:border-violet-200 group-hover:shadow-md dark:border-[#302842] dark:bg-[#211b32] dark:group-hover:border-violet-400/30">
          {company?.logo_url ? (
            <img
              src={company.logo_url}
              alt={company?.name ?? "Company"}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <Building2
              size={20}
              className="text-slate-400 transition-colors group-hover:text-violet-600 dark:text-[#8e86a5] dark:group-hover:text-violet-300"
            />
          )}
        </div>

        <div className="min-w-0 space-y-1.5">
          <h3 className="truncate text-sm font-semibold text-slate-900 transition-colors group-hover:text-violet-700 dark:text-[#f1eefb] dark:group-hover:text-violet-300 sm:text-[15px]">
            {app.job?.title ?? "Job Title Unavailable"}
          </h3>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-slate-500 dark:text-[#aaa2bd]">
            <span className="font-medium text-slate-700 dark:text-[#d4cde4]">
              {company?.name ?? "Unknown Company"}
            </span>

            {app.job?.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin
                  size={11}
                  className="shrink-0 text-slate-400 dark:text-[#8e86a5]"
                />
                {app.job.location}
              </span>
            )}

            {app.applied_at && (
              <span className="inline-flex items-center gap-1">
                <Calendar
                  size={11}
                  className="shrink-0 text-slate-400 dark:text-[#8e86a5]"
                />
                {formattedDate(app.applied_at)}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 pl-16 sm:justify-end sm:pl-0">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold ring-1 ring-inset ${statusConfig.className}`}
        >
          <StatusIcon size={12} strokeWidth={2.5} />
          {statusConfig.label}
        </span>

        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-transparent text-slate-400 transition-all duration-200 group-hover:border-violet-200 group-hover:bg-white group-hover:text-violet-700 group-hover:shadow-sm dark:text-[#8e86a5] dark:group-hover:border-[#403653] dark:group-hover:bg-[#211b32] dark:group-hover:text-violet-300"
        >
          <ChevronRight
            size={16}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );
}