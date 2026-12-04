"use client";

import { useFetch } from "@/hooks/useFetch";
import { getUserApplications } from "@/services/application";
import { useAppSelector } from "@/store/hooks/redux-hooks";
import { selectedUser } from "@/store/slices/authSlice";
import { Briefcase } from "lucide-react";
import React from "react";
import ApplicationCard from "./ApplicationCard";
import UserApplicationsListSkeleton from "@/components/skeletons/UserApplicationsListSkeleton";

export default function UserApplicationsList() {
  const userId = useAppSelector(selectedUser)?.id;

  const { data: applications, isLoading } = useFetch({
    queryKey: ["applications", userId],
    queryFn: () => getUserApplications(userId!),
    enabled: !!userId,
  });

  return (
    <section className="overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white shadow-[0_20px_60px_-25px_rgba(15,23,42,0.14)] transition-colors dark:border-[#302842] dark:bg-[#181426] dark:shadow-[0_20px_60px_-25px_rgba(0,0,0,0.45)]">
      <div className="relative isolate overflow-hidden border-b border-slate-100 px-5 py-5 dark:border-[#302842] sm:px-6 sm:py-6">
        <div className="pointer-events-none absolute -right-16 -top-24 h-56 w-56 rounded-full bg-violet-200/30 blur-3xl dark:bg-violet-500/10" />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700 ring-1 ring-violet-200/70 dark:bg-violet-400/10 dark:text-violet-300 dark:ring-violet-400/15">
              <Briefcase size={19} />
            </div>

            <div>
              <p className="mb-1 text-[10px] font-semibold tracking-[0.16em] text-violet-600 dark:text-violet-300">
                APPLICATION TRACKER
              </p>
              <h2 className="text-base font-semibold tracking-tight text-slate-950 dark:text-[#f1eefb] sm:text-lg">
                Recent Applications
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-[#aaa2bd]">
                Track the progress of your submitted applications.
              </p>
            </div>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-semibold text-slate-600 dark:border-[#302842] dark:bg-[#211b32] dark:text-[#c5bdd8]">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-500 dark:bg-violet-300" />
            {applications?.length ?? 0} Total
          </div>
        </div>
      </div>

      <div className="px-3 py-2 sm:px-4">
        {isLoading ? (
          <div className="divide-y divide-slate-100 dark:divide-[#302842]">
            {Array.from({ length: 3 }).map((_, i) => (
              <UserApplicationsListSkeleton key={i} i={i} />
            ))}
          </div>
        ) : applications && applications.length > 0 ? (
          <div className="divide-y divide-slate-100 dark:divide-[#302842]">
            {applications.map((app) => (
              <React.Fragment key={app.id}>
                <ApplicationCard app={app} />
              </React.Fragment>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 ring-1 ring-violet-200/70 dark:bg-violet-400/10 dark:text-violet-300 dark:ring-violet-400/15">
              <Briefcase size={23} />
            </div>

            <h3 className="mt-4 text-sm font-semibold text-slate-900 dark:text-[#f1eefb]">
              No applications yet
            </h3>

            <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-slate-500 dark:text-[#aaa2bd]">
              Start applying to open positions and your applications will
              appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}