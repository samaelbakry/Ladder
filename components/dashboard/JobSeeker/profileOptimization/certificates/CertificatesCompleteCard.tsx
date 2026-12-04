"use client";

import { useFetch } from "@/hooks/useFetch";
import { getCertificates } from "@/services/certificates";
import { useAppSelector } from "@/store/hooks/redux-hooks";
import { selectedUser } from "@/store/slices/authSlice";
import {
  AlertCircle,
  Loader2,
  LogIn,
  UserX,
  RefreshCw,
  Award,
} from "lucide-react";
import CertificatesForm from "./CertificatesForm";
import CertificatesView from "./CertificatesView";

export default function CertificatesCompleteCard() {
  const userId = useAppSelector(selectedUser)?.id;

  const {
    data: certificates = [],
    isLoading,
    isError,
    refetch,
  } = useFetch({
    queryFn: () => getCertificates(userId!),
    queryKey: ["certificates", userId],
    enabled: !!userId,
  });

  const cardClass =
    "relative isolate overflow-hidden rounded-2xl border border-violet-100/80 bg-white shadow-[0_12px_35px_-20px_rgba(109,40,217,0.18)] dark:border-violet-900/30 dark:bg-[#151124]";

  const iconClass =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/40 dark:text-violet-300";

  if (!userId) {
    return (
      <div className={`${cardClass} p-6`}>
        <div className="pointer-events-none absolute -right-12 -top-16 size-40 rounded-full bg-violet-200/30 blur-3xl dark:bg-violet-500/[0.07]" />

        <div className="relative flex flex-col items-center gap-4 text-center">
          <div className={iconClass}>
            <LogIn size={22} />
          </div>

          <div className="space-y-1.5">
            <h3 className="text-base font-semibold tracking-tight text-slate-900 dark:text-[#f1eefb]">
              Authentication Required
            </h3>

            <p className="text-sm leading-relaxed text-slate-500 dark:text-[#aaa2bd]">
              Please log in to view and manage your certificates.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className={`${cardClass} flex min-h-[220px] items-center justify-center p-6`}>
        <div className="pointer-events-none absolute -bottom-16 -left-12 size-40 rounded-full bg-violet-200/30 blur-3xl dark:bg-violet-500/[0.07]" />

        <div className="relative flex flex-col items-center gap-3">
          <Loader2 className="h-7 w-7 animate-spin text-violet-600 dark:text-violet-300" />

          <p className="text-sm font-medium text-slate-500 dark:text-[#aaa2bd]">
            Loading certificates...
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="relative isolate overflow-hidden rounded-2xl border border-rose-200/70 bg-white p-6 shadow-sm dark:border-rose-400/20 dark:bg-[#151124]">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-300">
            <AlertCircle size={22} />
          </div>

          <div className="space-y-1.5">
            <h3 className="text-base font-semibold text-slate-900 dark:text-[#f1eefb]">
              Failed to Load Certificates
            </h3>

            <p className="text-sm leading-relaxed text-slate-500 dark:text-[#aaa2bd]">
              Something went wrong while fetching your certificates.
            </p>
          </div>

          <button
            type="button"
            onClick={() => refetch()}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-violet-500/20 transition hover:bg-violet-700 active:scale-[0.98]"
          >
            <RefreshCw size={15} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!certificates || certificates.length === 0) {
    return (
      <div className="space-y-4">
        <div className={`${cardClass} p-5 sm:p-6`}>
          <div className="pointer-events-none absolute -right-12 -top-16 size-40 rounded-full bg-violet-200/30 blur-3xl dark:bg-violet-500/[0.07]" />

          <div className="relative flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-400/10 dark:text-amber-300">
              <Award size={21} />
            </div>

            <div className="min-w-0 space-y-1.5">
              <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-[#f1eefb]">
                Certificates
              </h2>

              <p className="text-sm leading-relaxed text-slate-500 dark:text-[#aaa2bd]">
                Add your certificates to strengthen your profile and stand out
                to employers.
              </p>
            </div>
          </div>
        </div>

        <CertificatesForm />
      </div>
    );
  }

  return (
    <CertificatesView
      certificates={certificates}
      refetch={refetch}
      isLoading={isLoading}
    />
  );
}