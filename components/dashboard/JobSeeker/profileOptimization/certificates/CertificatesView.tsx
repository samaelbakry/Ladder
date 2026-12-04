"use client";

import { deleteCertificate } from "@/services/certificates";
import { Certificate } from "@/types/profileOptimizing";
import {
  Award,
  Calendar,
  ExternalLink,
  Loader2,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import CertificatesForm from "./CertificatesForm";

export default function CertificatesView({
  certificates,
  refetch,
  isLoading,
}: {
  certificates: Certificate[];
  refetch: () => void;
  isLoading: boolean;
}) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    try {
      setDeletingId(id);
      await deleteCertificate(id);
      refetch();
    } catch (err) {
      console.error("Failed to delete certificate:", err);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-w-0 space-y-4">
      <section className="relative isolate min-w-0 overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-4 shadow-sm transition-colors dark:border-[#302842] dark:bg-[#181426] sm:p-5">
        <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-violet-200/30 blur-3xl dark:bg-violet-500/10" />

        <div className="relative flex min-w-0 items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] text-violet-600 dark:text-violet-300">
              <Award size={13} />
              PROFESSIONAL DEVELOPMENT
            </div>

            <h2 className="text-base font-semibold text-slate-950 dark:text-[#f1eefb]">
              Your Certificates
            </h2>

            <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-[#aaa2bd]">
              Manage your qualifications.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            aria-expanded={showAddForm}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-3 text-xs font-semibold text-white shadow-sm shadow-violet-600/20 transition hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#181426]"
          >
            {showAddForm ? <X size={15} /> : <Plus size={15} />}
            <span>{showAddForm ? "Cancel" : "Add"}</span>
          </button>
        </div>

        {isLoading ? (
          <div className="relative flex items-center justify-center py-10">
            <Loader2 className="h-5 w-5 animate-spin text-violet-600 dark:text-violet-300" />
          </div>
        ) : certificates?.length ? (
          <div className="relative mt-4 space-y-3">
            {certificates.map((cert: Certificate) => (
              <article
                key={cert.id}
                className="group min-w-0 rounded-xl border border-slate-200/70 bg-slate-50/70 p-3 transition-colors hover:border-violet-200 hover:bg-white dark:border-[#302842] dark:bg-[#211b32]/70 dark:hover:border-violet-400/30 dark:hover:bg-[#211b32]"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">
                    <Award size={17} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="break-words text-sm font-semibold leading-5 text-slate-900 dark:text-[#f1eefb]">
                      {cert.name || "Untitled Certificate"}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-500 dark:text-[#aaa2bd]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar
                          size={13}
                          className="shrink-0 text-violet-500 dark:text-violet-300"
                        />
                        {cert.issue_date}
                      </span>

                      {cert.credential_url && (
                        <Link
                          href={cert.credential_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-violet-600 transition hover:text-violet-700 hover:underline dark:text-violet-300 dark:hover:text-violet-200"
                        >
                          Verify
                          <ExternalLink size={12} />
                        </Link>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(cert.id)}
                    disabled={deletingId === cert.id}
                    aria-label={`Delete ${cert.name || "certificate"}`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-50 dark:text-[#8e86a5] dark:hover:bg-rose-400/10 dark:hover:text-rose-300"
                  >
                    {deletingId === cert.id ? (
                      <Loader2 size={15} className="animate-spin" />
                    ) : (
                      <Trash2 size={15} />
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="relative mt-4 flex flex-col items-center rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center dark:border-[#302842]">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">
              <Award size={19} />
            </div>

            <h3 className="text-sm font-semibold text-slate-900 dark:text-[#f1eefb]">
              No certificates yet
            </h3>

            <p className="mt-1 max-w-xs text-xs leading-5 text-slate-500 dark:text-[#aaa2bd]">
              Add your certificates to showcase your qualifications.
            </p>
          </div>
        )}
      </section>

      {showAddForm && (
        <CertificatesForm
          onSuccess={() => {
            setShowAddForm(false);
            refetch();
          }}
        />
      )}
    </div>
  );
}