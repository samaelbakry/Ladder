"use client";

import { useFetch } from "@/hooks/useFetch";
import { calculateProfileCompletion } from "@/lib/helpers";
import { getCertificates } from "@/services/certificates";
import { getJobSeekerProfile } from "@/services/jobSeekerProfile";
import { useAppSelector } from "@/store/hooks/redux-hooks";
import { selectedUser } from "@/store/slices/authSlice";
import {
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Target,
} from "lucide-react";

export default function ProfileCompletionCard() {
  const userId = useAppSelector(selectedUser)?.id;

  const { data: certificates = [] } = useFetch({
    queryFn: () => getCertificates(userId!),
    queryKey: ["certificates", userId],
    enabled: !!userId,
  });

  const { data: profile } = useFetch({
    queryFn: () => getJobSeekerProfile(userId!),
    queryKey: ["jobSeekerProfile", userId],
    enabled: !!userId,
  });

  const { percentage, missing } = calculateProfileCompletion(
    profile ?? null,
    certificates,
  );

  const progress = Math.min(100, Math.max(0, percentage));

  return (
    <section className="relative isolate overflow-hidden rounded-[2rem] border border-violet-100/80 bg-white/85 p-5 shadow-[0_20px_60px_-25px_rgba(91,33,182,0.16)] backdrop-blur-xl sm:p-7 lg:p-8 dark:border-violet-900/30 dark:bg-[#110e1d]/85 dark:shadow-black/20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -right-20 -top-24 size-72 rounded-full bg-violet-300/20 blur-3xl dark:bg-violet-500/[0.08]" />
        <div className="absolute -bottom-24 -left-20 size-72 rounded-full bg-fuchsia-200/20 blur-3xl dark:bg-fuchsia-500/[0.06]" />
      </div>

      <div className="relative z-10 space-y-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-200/70 bg-violet-50/80 px-3 py-1 text-[11px] font-bold tracking-wide text-violet-700 dark:border-violet-400/20 dark:bg-violet-950/30 dark:text-violet-300">
              <Sparkles size={12} />
              Profile Status
            </div>

            <h2 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
              Complete Your Profile
            </h2>

            <p className="max-w-xl text-xs leading-5 text-slate-500 sm:text-sm dark:text-slate-400">
              A complete profile helps employers match you with relevant
              opportunities.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-violet-100/70 bg-white/70 px-4 py-3 dark:border-violet-900/30 dark:bg-violet-950/20">
            <div className="flex size-11 items-center justify-center rounded-xl bg-violet-100/80 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300">
              <Target size={21} />
            </div>

            <div>
              <span className="block text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                {progress}%
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Completed
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div
            role="progressbar"
            aria-label="Profile completion"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="h-3 w-full overflow-hidden rounded-full bg-violet-100/70 p-0.5 dark:bg-violet-950/50"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-500 transition-[width] duration-700 ease-out dark:from-violet-400 dark:via-fuchsia-400 dark:to-indigo-400"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 dark:text-slate-500">
            <span>{missing.length > 0 ? "Keep going" : "All set"}</span>
            <span>{missing.length} items remaining</span>
          </div>
        </div>

        {missing.length > 0 ? (
          <div className="rounded-2xl border border-violet-100/80 bg-violet-50/50 p-4 sm:p-5 dark:border-violet-900/30 dark:bg-violet-950/20">
            <div className="mb-3 flex items-center gap-2">
              <AlertCircle size={15} className="text-violet-600 dark:text-violet-400" />
              <p className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Complete these details
              </p>
            </div>

            <ul className="grid gap-2.5 sm:grid-cols-2">
              {missing.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-xs font-medium text-slate-600 dark:text-slate-300"
                >
                  <span className="size-1.5 shrink-0 rounded-full bg-violet-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-2xl border border-emerald-200/70 bg-emerald-50/70 p-4 text-emerald-800 dark:border-emerald-900/40 dark:bg-emerald-950/20 dark:text-emerald-300">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
              <CheckCircle2 size={18} />
            </div>

            <div>
              <p className="text-sm font-semibold">
                Your profile is complete!
              </p>
              <p className="mt-0.5 text-xs text-emerald-700/80 dark:text-emerald-300/70">
                You’re ready to be discovered by recruiters.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}