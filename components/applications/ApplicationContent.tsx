"use client";

import { Input } from "@/components/ui/input";
import {
  applicationFormSchema,
  ApplicationFormValues,
} from "@/schemas/application";
import { applyForJob } from "@/services/application";
import { useAppSelector } from "@/store/hooks/redux-hooks";
import { selectedUser } from "@/store/slices/authSlice";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  BriefcaseBusiness,
  Building2,
  FileText,
  Loader,
  MapPin,
  Sparkles,
} from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";

export default function ApplicationContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const jobId = searchParams.get("id");
  const jobTitle = searchParams.get("title");
  const companyName = searchParams.get("company");
  const jobLocation = searchParams.get("location");

  const userId = useAppSelector(selectedUser)?.id;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      resume_url: "",
      cover_letter: "",
      status: "pending",
    },
    resolver: zodResolver(applicationFormSchema),
  });

  const onSubmit: SubmitHandler<ApplicationFormValues> = async (formData) => {
    if (!userId) {
      toast("Please login first.");
      return;
    }

    if (!jobId) {
      toast("Invalid job.");
      return;
    }

    try {
      await applyForJob({
        jobId,
        resumeUrl: formData.resume_url,
        coverLetter: formData.cover_letter,
      });

      toast("Application submitted successfully.");

      setTimeout(() => {
        router.push("/jobSeeker/dashboard");
      }, 1000);

      reset({
        resume_url: "",
        cover_letter: "",
        status: "pending",
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong.";

      toast(message);
    }
  };

  return (
    <main className="relative isolate min-h-screen overflow-clip bg-[#faf9ff] text-slate-900 selection:bg-violet-500/20 selection:text-violet-950 dark:bg-[#0b0915] dark:text-slate-100 dark:selection:text-violet-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 top-52 size-90 rounded-full bg-fuchsia-200/30 blur-[110px] dark:bg-fuchsia-500/5" />
      </div>

      <div className="relative mx-auto my-10 w-full max-w-5xl">
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-lg shadow-slate-950/5 dark:border-slate-800 dark:bg-slate-900">
          <header className="relative overflow-hidden border-b border-violet-100 bg-violet-50/70 px-6 py-8 text-slate-800 dark:border-violet-900/30 dark:bg-violet-950/20 dark:text-slate-100 sm:px-8 sm:py-10">
            <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full bg-violet-200/25 blur-3xl dark:bg-violet-500/5" />

            <div className="relative">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-200/70 bg-white/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-violet-700 dark:border-violet-800/50 dark:bg-slate-900/50 dark:text-violet-300">
                <Sparkles className="h-3.5 w-3.5" />
                Job Application
              </div>

              <h1 className="max-w-3xl text-2xl font-semibold tracking-tight sm:text-3xl">
                {jobTitle ? `Apply for ${jobTitle}` : "Apply for this Job"}
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {companyName || jobLocation ? (
                  <>
                    Applying at{" "}
                    <strong className="font-semibold text-slate-800 dark:text-slate-100">
                      {companyName ?? "Company"}
                    </strong>
                    {jobLocation ? ` · ${jobLocation}` : ""}
                  </>
                ) : (
                  "Complete the form below to submit your application. Your saved profile details will automatically be attached."
                )}
              </p>
            </div>
          </header>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-7 p-5 sm:p-8"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="resume_url"
                  className="text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Resume URL <span className="text-rose-500">*</span>
                </label>

                <span className="text-xs text-slate-400">
                  PDF or Google Drive link
                </span>
              </div>

              <Controller
                name="resume_url"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="resume_url"
                    placeholder="https://drive.google.com/your-resume"
                    className="h-11 rounded-xl border-slate-200 bg-slate-50/70 px-4 text-sm transition-colors placeholder:text-slate-400 focus-visible:border-violet-400 focus-visible:ring-violet-400/15 dark:border-slate-700 dark:bg-slate-950/50 dark:focus-visible:border-violet-400"
                  />
                )}
              />

              {errors.resume_url && (
                <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-500">
                  <span>✕</span> {errors.resume_url.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="cover_letter"
                className="text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Cover Letter <span className="text-rose-500">*</span>
              </label>

              <Controller
                name="cover_letter"
                control={control}
                render={({ field }) => (
                  <textarea
                    {...field}
                    id="cover_letter"
                    rows={6}
                    placeholder="Tell the recruiter why you're a great fit for this role..."
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-800 transition-colors placeholder:text-slate-400 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/15 dark:border-slate-700 dark:bg-slate-950/50 dark:text-slate-100 dark:focus:border-violet-400"
                  />
                )}
              />

              {errors.cover_letter && (
                <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-500">
                  <span>✕</span> {errors.cover_letter.message}
                </p>
              )}
            </div>

            <section className="space-y-4 rounded-2xl border border-violet-100/80 bg-violet-50/40 p-4 dark:border-violet-900/30 dark:bg-violet-950/15 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Application Details
                </h2>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/70 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300">
                  <span className="size-1.5 rounded-full bg-amber-500" />
                  Pending Submission
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200/70 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
                  <div className="mb-2 flex items-center gap-2 text-slate-400">
                    <BriefcaseBusiness className="size-3.5" />
                    <span className="text-xs font-medium">Position</span>
                  </div>
                  <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {jobTitle ?? "Not Specified"}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/70 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
                  <div className="mb-2 flex items-center gap-2 text-slate-400">
                    <Building2 className="size-3.5" />
                    <span className="text-xs font-medium">Company</span>
                  </div>
                  <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {companyName ?? "Not Specified"}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/70 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
                  <div className="mb-2 flex items-center gap-2 text-slate-400">
                    <MapPin className="size-3.5" />
                    <span className="text-xs font-medium">Location</span>
                  </div>
                  <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {jobLocation ?? "Not Specified"}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/70 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
                  <div className="mb-2 flex items-center gap-2 text-slate-400">
                    <FileText className="size-3.5" />
                    <span className="text-xs font-medium">
                      Job Reference ID
                    </span>
                  </div>
                  <p className="truncate font-mono text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {jobId ?? "Not Found"}
                  </p>
                </div>
              </div>
            </section>

            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 dark:border-slate-800 sm:flex-row sm:justify-end">
              <button
                onClick={() => router.back()}
                type="button"
                className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 active:bg-slate-200/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/20 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-violet-600/10 transition-colors hover:bg-violet-500 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-violet-500 dark:hover:bg-violet-400"
              >
                {isSubmitting && <Loader className="size-4 animate-spin" />}
                {isSubmitting
                  ? "Submitting Application..."
                  : "Submit Application"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}