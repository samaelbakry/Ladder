"use client";

import UserApplicationsListSkeleton from "@/components/skeletons/UserApplicationsListSkeleton";
import { useFetch } from "@/hooks/useFetch";
import { formattedDate } from "@/lib/helpers";
import { getUserApplications } from "@/services/application";
import { useAppSelector } from "@/store/hooks/redux-hooks";
import { selectedUser } from "@/store/slices/authSlice";
import {
  Calendar,
  Clock,
  FileText,
  Phone,
  Video,
  Briefcase,
} from "lucide-react";
import { useState } from "react";

export default function InterviewsStatus() {
  const userId = useAppSelector(selectedUser)?.id;
  const [currentTime] = useState(() => Date.now());

  const { data: applications, isLoading } = useFetch({
    queryKey: ["applications", userId],
    queryFn: () => getUserApplications(userId!),
    enabled: !!userId,
  });

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <UserApplicationsListSkeleton key={i} i={i} />
        ))}
      </div>
    );
  }

  const interviews =
    applications?.flatMap((application) => application.interviews ?? []) ?? [];

  if (interviews.length === 0) {
    return (
      <section className="overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white shadow-[0_20px_60px_-25px_rgba(15,23,42,0.14)] transition-colors dark:border-[#302842] dark:bg-[#181426] dark:shadow-[0_20px_60px_-25px_rgba(0,0,0,0.45)]">
        <div className="relative isolate flex flex-col items-center justify-center overflow-hidden px-6 py-14 text-center">
          <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-violet-200/30 blur-3xl dark:bg-violet-500/10" />

          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 ring-1 ring-violet-200/70 dark:bg-violet-400/10 dark:text-violet-300 dark:ring-violet-400/15">
            <Briefcase size={23} />
          </div>

          <h3 className="relative mt-4 text-sm font-semibold text-slate-900 dark:text-[#f1eefb]">
            No scheduled interviews
          </h3>

          <p className="relative mt-1.5 max-w-xs text-xs leading-relaxed text-slate-500 dark:text-[#aaa2bd]">
            Interviews will appear here once they are scheduled.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white shadow-[0_20px_60px_-25px_rgba(15,23,42,0.14)] transition-colors dark:border-[#302842] dark:bg-[#181426] dark:shadow-[0_20px_60px_-25px_rgba(0,0,0,0.45)]">
      <div className="relative isolate overflow-hidden border-b border-slate-100 px-5 py-5 dark:border-[#302842] sm:px-6 sm:py-6">
        <div className="pointer-events-none absolute -right-16 -top-24 h-56 w-56 rounded-full bg-violet-200/30 blur-3xl dark:bg-violet-500/10" />

        <div className="relative flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700 ring-1 ring-violet-200/70 dark:bg-violet-400/10 dark:text-violet-300 dark:ring-violet-400/15">
              <Video size={19} />
            </div>

            <div className="min-w-0">
              <p className="mb-1 text-[10px] font-semibold tracking-[0.16em] text-violet-600 dark:text-violet-300">
                INTERVIEW TRACKER
              </p>

              <h2 className="text-base font-semibold tracking-tight text-slate-950 dark:text-[#f1eefb] sm:text-lg">
                Scheduled Interviews
              </h2>

              <p className="mt-1 text-xs text-slate-500 dark:text-[#aaa2bd]">
                Your upcoming interview schedule
              </p>
            </div>
          </div>

          <div className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full border border-violet-200/70 bg-violet-50 px-2.5 text-[11px] font-semibold text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300">
            {interviews.length}
          </div>
        </div>
      </div>

      <div className="space-y-3 p-4 sm:p-5">
        {interviews.map((interview) => {
          const scheduledDate = new Date(
            interview.scheduled_at,
          ).toLocaleDateString();
          const isPhone = interview.interview_type === "phone";
          const InterviewIcon = isPhone ? Phone : Video;
          const isPassed =
            new Date(interview.scheduled_at).getTime() < currentTime;

          return (
            <article
              key={interview.id}
              className={`group relative overflow-hidden rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-18px_rgba(15,23,42,0.3)] dark:hover:shadow-black/20 ${
                isPassed
                  ? "border-slate-200/70 bg-slate-50/40 opacity-60 dark:border-[#302842] dark:bg-[#211b32]/40"
                  : "border-slate-200/80 bg-slate-50/50 hover:border-violet-200 hover:bg-white dark:border-[#302842] dark:bg-[#211b32]/60 dark:hover:border-violet-400/30 dark:hover:bg-[#211b32]"
              }`}
            >
              <div
                className={`pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-150 ${
                  isPhone
                    ? "bg-blue-100/70 dark:bg-blue-400/10"
                    : "bg-violet-100/70 dark:bg-violet-400/10"
                }`}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ${
                        isPhone
                          ? "bg-blue-50 text-blue-600 ring-blue-100 dark:bg-blue-400/10 dark:text-blue-300 dark:ring-blue-400/15"
                          : "bg-violet-100 text-violet-700 ring-violet-200/70 dark:bg-violet-400/10 dark:text-violet-300 dark:ring-violet-400/15"
                      }`}
                    >
                      <InterviewIcon size={17} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-slate-900 dark:text-[#f1eefb]">
                        {interview.interview_type} Interview
                      </h3>

                      <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-400 dark:text-[#8e86a5]">
                        Interview meeting
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ring-1 ring-inset ${
                      isPassed
                        ? "bg-slate-100 text-slate-500 ring-slate-300 dark:bg-slate-400/10 dark:text-slate-400 dark:ring-slate-400/20"
                        : "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20"
                    }`}
                  >
                    <span
                      className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                        isPassed ? "bg-slate-400" : "bg-emerald-500"
                      }`}
                    />

                    {isPassed ? "Passed" : interview.status}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-600 shadow-sm dark:border-[#302842] dark:bg-[#181426] dark:text-[#c5bdd8]">
                    <Calendar
                      size={12}
                      className="text-violet-500 dark:text-violet-300"
                    />
                    {formattedDate(interview.scheduled_at)}
                  </div>

                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-600 shadow-sm dark:border-[#302842] dark:bg-[#181426] dark:text-[#c5bdd8]">
                    <Clock
                      size={12}
                      className="text-violet-500 dark:text-violet-300"
                    />
                    {scheduledDate} · {interview.duration_minutes} mins
                  </div>
                </div>

                {interview.notes?.trim() && (
                  <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200/60 bg-amber-50/70 p-3 text-xs text-amber-900 dark:border-amber-400/15 dark:bg-amber-400/5 dark:text-amber-200">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-400/10 dark:text-amber-300">
                      <FileText size={13} />
                    </div>

                    <p className="pt-0.5 leading-relaxed">
                      <span className="font-semibold">Note:</span>{" "}
                      {interview.notes.trim()}
                    </p>
                  </div>
                )}
              </div>

              <div
                className={`absolute bottom-0 left-4 right-4 h-0.5 rounded-full opacity-50 transition-all duration-300 group-hover:left-0 group-hover:right-0 group-hover:opacity-100 ${
                  isPhone
                    ? "bg-blue-500"
                    : "bg-violet-500 dark:bg-violet-400"
                }`}
              />
            </article>
          );
        })}
      </div>
    </section>
  );
}