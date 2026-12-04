"use client";

import { useFetch } from "@/hooks/useFetch";
import { getDashboardStats } from "@/services/application";
import { useAppSelector } from "@/store/hooks/redux-hooks";
import { selectedUser } from "@/store/slices/authSlice";
import {
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Video,
  XCircle,
  ArrowUpRight,
} from "lucide-react";

export default function DashboardStats() {
  const userId = useAppSelector(selectedUser)?.id;

  const { data: stats, isLoading } = useFetch({
    queryFn: () => getDashboardStats(userId!),
    queryKey: ["dashboardStats", userId],
    enabled: !!userId,
  });

  const cards = [
    {
      title: "Pending",
      value: stats?.Reviewing ?? 0,
      icon: Clock3,
      iconColor: "text-amber-600 dark:text-amber-300",
      iconBg: "bg-amber-50 dark:bg-amber-400/10",
      accent: "bg-amber-500",
    },
    {
      title: "Interviews",
      value: stats?.Interview ?? 0,
      icon: Video,
      iconColor: "text-violet-600 dark:text-violet-300",
      iconBg: "bg-violet-50 dark:bg-violet-400/10",
      accent: "bg-violet-500",
    },
    {
      title: "Accepted Offers",
      value: stats?.Offer ?? 0,
      icon: CheckCircle2,
      iconColor: "text-emerald-600 dark:text-emerald-300",
      iconBg: "bg-emerald-50 dark:bg-emerald-400/10",
      accent: "bg-emerald-500",
    },
    {
      title: "Rejected",
      value: stats?.rejected ?? 0,
      icon: XCircle,
      iconColor: "text-rose-600 dark:text-rose-300",
      iconBg: "bg-rose-50 dark:bg-rose-400/10",
      accent: "bg-rose-500",
    },
  ];

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-violet-600 dark:text-violet-300">
            APPLICATION OVERVIEW
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-[#f1eefb]">
            Your job search
          </h2>
        </div>

        <div className="hidden items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-3 py-1.5 text-xs font-medium text-slate-500 dark:border-[#302842] dark:bg-[#181426]/80 dark:text-[#aaa2bd] sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
          Application stats
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <div className="group relative overflow-hidden rounded-[1.75rem] border border-violet-200/70 bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-950/5 dark:border-violet-300/15 dark:from-[#211b32] dark:via-[#181426] dark:to-[#1c1930] dark:hover:shadow-violet-950/20 sm:col-span-2 xl:col-span-1">
          <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-violet-300/20 blur-3xl dark:bg-violet-400/10" />

          <div className="relative flex h-full flex-col justify-between gap-8">
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200">
                <BriefcaseBusiness size={20} />
              </div>

              <span className="inline-flex items-center gap-1 rounded-full border border-violet-200/70 bg-white/70 px-2.5 py-1 text-[10px] font-semibold text-violet-700 dark:border-violet-300/15 dark:bg-violet-300/10 dark:text-violet-200">
                <ArrowUpRight size={12} />
                Total
              </span>
            </div>

            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-[#aaa2bd]">
                Applied Jobs
              </p>

              {isLoading ? (
                <div className="mt-2 h-10 w-24 animate-pulse rounded-lg bg-violet-100 dark:bg-violet-300/10" />
              ) : (
                <h3 className="mt-1 text-4xl font-bold tracking-tight text-slate-950 dark:text-[#f1eefb]">
                  {(stats?.applied ?? 0).toLocaleString()}
                </h3>
              )}

              <p className="mt-2 text-xs text-slate-500 dark:text-[#9188a8]">
                Applications submitted
              </p>
            </div>
          </div>
        </div>

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200/70 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-950/5 dark:border-[#302842] dark:bg-[#181426] dark:hover:border-violet-300/20 dark:hover:shadow-violet-950/20"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.iconBg} ${card.iconColor}`}
                >
                  <Icon size={18} />
                </div>

                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-200 transition-colors group-hover:bg-violet-400 dark:bg-[#403651] dark:group-hover:bg-violet-300" />
              </div>

              <div className="mt-6">
                <p className="text-xs font-medium text-slate-500 dark:text-[#aaa2bd]">
                  {card.title}
                </p>

                {isLoading ? (
                  <div className="mt-2 h-8 w-16 animate-pulse rounded-lg bg-slate-100 dark:bg-[#211b32]" />
                ) : (
                  <h3 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 dark:text-[#f1eefb]">
                    {card.value.toLocaleString()}
                  </h3>
                )}
              </div>

              <div className="absolute inset-x-5 bottom-0 h-px bg-slate-100 dark:bg-[#302842]">
                <div
                  className={`h-full w-1/3 rounded-full opacity-0 transition-all duration-300 group-hover:w-full group-hover:opacity-100 ${card.accent}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}