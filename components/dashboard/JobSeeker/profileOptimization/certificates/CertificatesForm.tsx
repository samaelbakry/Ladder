"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  Award,
  Building2,
  CalendarDays,
  ExternalLink,
  Loader2,
  Plus,
  Sparkles,
} from "lucide-react";

import { createCertificate } from "@/services/certificates";
import { useAppSelector } from "@/store/hooks/redux-hooks";
import { selectedUser } from "@/store/slices/authSlice";

interface CertificatesFormProps {
  onSuccess?: () => void;
}

export default function CertificatesForm({
  onSuccess,
}: CertificatesFormProps) {
  const userId = useAppSelector(selectedUser)?.id;

  const [formData, setFormData] = useState({
    name: "",
    issuer: "",
    issue_date: "",
    credential_url: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!userId) {
      setErrorMessage("You must be logged in to add a certificate.");
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage(null);

      await createCertificate(userId, {
        name: formData.name,
        issuer: formData.issuer || null,
        issue_date: formData.issue_date || null,
        credential_url: formData.credential_url || null,
        created_at: new Date().toLocaleString(),
      });

      setFormData({
        name: "",
        issuer: "",
        issue_date: "",
        credential_url: "",
      });

      onSuccess?.();
    } catch (error: unknown) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Failed to submit certificate",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName =
    "h-11 w-full min-w-0 rounded-xl border border-violet-100/80 bg-[#faf9ff] pl-10 pr-3 text-sm text-slate-900 outline-none transition duration-200 placeholder:text-slate-400 hover:border-violet-200 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10 dark:border-violet-900/40 dark:bg-[#211b32]/70 dark:text-[#f1eefb] dark:placeholder:text-[#766d8e] dark:hover:border-violet-400/50 dark:focus:border-violet-400 dark:focus:bg-[#211b32] dark:focus:ring-violet-400/10";

  const labelClassName =
    "mb-2 block text-xs font-semibold text-slate-700 dark:text-[#d5cfe5]";

  const iconClassName =
    "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-400 dark:text-violet-300/70";

  return (
    <section className="relative isolate min-w-0 overflow-hidden rounded-2xl border border-violet-100/80 bg-white shadow-[0_16px_45px_-30px_rgba(109,40,217,0.22)] transition-shadow duration-300 hover:shadow-[0_20px_50px_-30px_rgba(109,40,217,0.3)] dark:border-violet-900/30 dark:bg-[#151124] dark:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.7)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 size-64 rounded-full bg-violet-200/30 blur-3xl dark:bg-violet-500/[0.07]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 size-64 rounded-full bg-indigo-200/20 blur-3xl dark:bg-indigo-500/[0.06]"
      />

      <div className="relative z-10 p-5 sm:p-6">
        <header className="mb-6 flex items-start gap-3 border-b border-violet-100/80 pb-5 dark:border-violet-900/30">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 shadow-sm shadow-violet-900/[0.03] dark:bg-violet-400/10 dark:text-violet-300">
            <Award size={20} strokeWidth={1.8} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-violet-600 dark:text-violet-300">
              <Sparkles size={12} />
              Credentials
            </div>

            <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-[#f1eefb]">
              Add a certificate
            </h2>

            <p className="mt-1.5 text-xs leading-5 text-slate-500 dark:text-[#aaa2bd]">
              Showcase your professional achievements and certifications.
            </p>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-rose-200/80 bg-rose-50/70 p-3 text-xs leading-5 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/[0.07] dark:text-rose-300"
            >
              <span className="mt-1 size-2 shrink-0 rounded-full bg-rose-500" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div>
            <label htmlFor="certificate-name" className={labelClassName}>
              Certificate name <span className="text-violet-500">*</span>
            </label>

            <div className="relative">
              <Award size={16} className={iconClassName} />

              <input
                id="certificate-name"
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. React Developer"
                className={inputClassName}
              />
            </div>
          </div>

          <div>
            <label htmlFor="certificate-issuer" className={labelClassName}>
              Issuer / organization
            </label>

            <div className="relative">
              <Building2 size={16} className={iconClassName} />

              <input
                id="certificate-issuer"
                type="text"
                name="issuer"
                value={formData.issuer}
                onChange={handleChange}
                placeholder="e.g. Meta"
                className={inputClassName}
              />
            </div>
          </div>

          <div>
            <label htmlFor="certificate-date" className={labelClassName}>
              Issue date
            </label>

            <div className="relative">
              <CalendarDays size={16} className={iconClassName} />

              <input
                id="certificate-date"
                type="date"
                name="issue_date"
                value={formData.issue_date}
                onChange={handleChange}
                className={inputClassName}
              />
            </div>
          </div>

          <div>
            <label htmlFor="certificate-url" className={labelClassName}>
              Credential URL
            </label>

            <div className="relative">
              <ExternalLink size={16} className={iconClassName} />

              <input
                id="certificate-url"
                type="url"
                name="credential_url"
                value={formData.credential_url}
                onChange={handleChange}
                placeholder="https://..."
                className={inputClassName}
              />
            </div>
          </div>

          <footer className="space-y-4 border-t border-violet-100/80 pt-4 dark:border-violet-900/30">
            <p className="text-[11px] leading-5 text-slate-500 dark:text-[#8e84a8]">
              Only the certificate name is required.
            </p>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 text-sm font-semibold text-white shadow-md shadow-violet-500/15 transition-all duration-200 hover:-translate-y-0.5 hover:from-violet-700 hover:to-indigo-700 hover:shadow-lg hover:shadow-violet-500/20 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Saving certificate...
                </>
              ) : (
                <>
                  <Plus size={17} />
                  Save certificate
                </>
              )}
            </button>
          </footer>
        </form>
      </div>
    </section>
  );
}