"use client";

import { useForm, type Resolver, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  AlertCircle,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  FileText,
  Globe,
  Loader2,
  MapPin,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";

import { upsertJobSeekerProfile } from "@/services/jobSeekerProfile";
import { JobSeekerProfile } from "@/types/profileOptimizing";
import {
  ProfileFormValues,
  profileSchema,
} from "@/schemas/jobSeekerProfileOptimization";

interface Props {
  userId: string;
  profile?: JobSeekerProfile | null;
  onSuccess: () => void;
}

const inputClassName =
  "h-11 w-full rounded-xl border border-slate-200/80 bg-white/80 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-violet-300 focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-[#302842] dark:bg-[#211b32]/80 dark:text-[#f1eefb] dark:placeholder:text-[#766d8e] dark:hover:border-violet-400/50 dark:focus:border-violet-400 dark:focus:ring-violet-400/10";

const selectClassName =
  "h-11 w-full appearance-none rounded-xl border border-slate-200/80 bg-white/80 pl-10 pr-9 text-sm text-slate-900 outline-none transition hover:border-violet-300 focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-[#302842] dark:bg-[#211b32]/80 dark:text-[#f1eefb] dark:hover:border-violet-400/50 dark:focus:border-violet-400 dark:focus:ring-violet-400/10";

const labelClassName =
  "text-sm font-medium text-slate-700 dark:text-[#d5cfe5]";

const iconClassName =
  "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[#8e84a8]";

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 space-y-2">
      <label htmlFor={htmlFor} className={labelClassName}>
        {label}
      </label>
      {children}
      {error && (
        <p className="flex items-start gap-1.5 text-xs font-medium text-rose-500">
          <AlertCircle size={14} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

function SelectField({
  id,
  icon: Icon,
  children,
  register,
}: {
  id: string;
  icon: typeof UserCheck;
  children: React.ReactNode;
  register: ReturnType<typeof useForm<ProfileFormValues>>["register"];
}) {
  return (
    <div className="relative">
      <Icon size={16} className={iconClassName} />
      <select id={id} {...register(id as keyof ProfileFormValues)} className={selectClassName}>
        {children}
      </select>
      <ChevronDown
        size={15}
        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[#8e84a8]"
      />
    </div>
  );
}

export default function JobSeekerProfileForm({
  userId,
  profile,
  onSuccess,
}: Props) {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema) as Resolver<ProfileFormValues>,
    defaultValues: {
      target_job_title: profile?.target_job_title ?? "",
      experience_years: profile?.experience_years ?? 0,
      experience_level: profile?.experience_level ?? undefined,
      skills: profile?.skills?.join(", ") ?? "",
      preferred_location: profile?.preferred_location ?? "",
      work_mode: profile?.work_mode ?? undefined,
      employment_type: profile?.employment_type ?? undefined,
      bio: profile?.bio ?? "",
    },
  });

  const mutation = useMutation({
    mutationFn: (values: ProfileFormValues) =>
      upsertJobSeekerProfile({
        user_id: userId,
        target_job_title: values.target_job_title,
        experience_years: Number(values.experience_years),
        experience_level: values.experience_level,
        skills: values.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
        preferred_location: values.preferred_location,
        work_mode: values.work_mode,
        employment_type: values.employment_type,
        bio: values.bio,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["jobSeekerProfile", userId],
      });
      onSuccess?.();
    },
  });

  const onSubmit: SubmitHandler<ProfileFormValues> = (values) => {
   mutation.mutate(values);
  };

  return (
    <section className="relative isolate mx-auto w-full max-w-7xl overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_80px_-36px_rgba(30,20,60,0.25)] dark:border-[#302842] dark:bg-[#181426] dark:shadow-[0_24px_80px_-36px_rgba(0,0,0,0.7)]">
      <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl dark:bg-violet-500/10" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl dark:bg-indigo-500/10" />

      <div className="relative z-10 p-5 sm:p-8 lg:p-9">
        <header className="mb-8 flex items-start justify-between gap-4 border-b border-slate-100 pb-6 dark:border-[#302842]">
          <div className="min-w-0">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-200/80 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300">
              <Sparkles size={14} />
              Career preferences
            </div>

            <h2 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-[#f1eefb] sm:text-3xl">
              {profile ? "Edit your profile" : "Build your profile"}
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 dark:text-[#aaa2bd]">
              Share your career goals and preferences to help employers find
              the right match for you.
            </p>
          </div>

          <button
            type="button"
            onClick={onSuccess}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-500 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 focus:outline-none focus:ring-4 focus:ring-violet-500/10 dark:border-[#302842] dark:bg-[#211b32] dark:text-[#aaa2bd] dark:hover:border-violet-400/40 dark:hover:bg-violet-400/10 dark:hover:text-violet-300"
            aria-label="Close form"
          >
            <X size={17} />
          </button>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">
                <Briefcase size={17} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-[#f1eefb]">
                  Career details
                </h3>
                <p className="text-xs text-slate-500 dark:text-[#8e84a8]">
                  Define your target role and experience
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Target job title"
                htmlFor="target_job_title"
                error={errors.target_job_title?.message}
              >
                <div className="relative">
                  <Briefcase size={16} className={iconClassName} />
                  <input
                    id="target_job_title"
                    {...register("target_job_title")}
                    placeholder="e.g. Frontend Developer"
                    className={inputClassName}
                  />
                </div>
              </Field>

              <Field
                label="Years of experience"
                htmlFor="experience_years"
                error={errors.experience_years?.message}
              >
                <div className="relative">
                  <Calendar size={16} className={iconClassName} />
                  <input
                    id="experience_years"
                    type="number"
                    min={0}
                    {...register("experience_years", {
                      valueAsNumber: true,
                    })}
                    placeholder="0"
                    className={inputClassName}
                  />
                </div>
              </Field>

              <Field
                label="Experience level"
                htmlFor="experience_level"
                error={errors.experience_level?.message}
              >
                <SelectField
                  id="experience_level"
                  icon={UserCheck}
                  register={register}
                >
                  <option value="">Select level</option>
                  <option value="Entry Level">Entry Level</option>
                  <option value="Junior">Junior</option>
                  <option value="Mid Level">Mid Level</option>
                  <option value="Senior">Senior</option>
                  <option value="Lead">Lead</option>
                </SelectField>
              </Field>

              <Field
                label="Preferred location"
                htmlFor="preferred_location"
                error={errors.preferred_location?.message}
              >
                <div className="relative">
                  <MapPin size={16} className={iconClassName} />
                  <input
                    id="preferred_location"
                    {...register("preferred_location")}
                    placeholder="e.g. Cairo, Egypt or Remote"
                    className={inputClassName}
                  />
                </div>
              </Field>

              <Field
                label="Work mode"
                htmlFor="work_mode"
                error={errors.work_mode?.message}
              >
                <SelectField id="work_mode" icon={Globe} register={register}>
                  <option value="">Select work mode</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                </SelectField>
              </Field>

              <Field
                label="Employment type"
                htmlFor="employment_type"
                error={errors.employment_type?.message}
              >
                <SelectField
                  id="employment_type"
                  icon={Clock}
                  register={register}
                >
                  <option value="">Select employment type</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                </SelectField>
              </Field>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300">
                <Code2 size={17} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-[#f1eefb]">
                  Skills & introduction
                </h3>
                <p className="text-xs text-slate-500 dark:text-[#8e84a8]">
                  Highlight what you bring to the role
                </p>
              </div>
            </div>

            <Field
              label="Key skills"
              htmlFor="skills"
              error={errors.skills?.message}
            >
              <div className="relative">
                <Code2 size={16} className={iconClassName} />
                <input
                  id="skills"
                  {...register("skills")}
                  placeholder="React, TypeScript, Next.js, Tailwind CSS"
                  className={inputClassName}
                />
              </div>
              <p className="mt-2 text-xs text-slate-400 dark:text-[#8e84a8]">
                Separate each skill with a comma.
              </p>
            </Field>

            <Field
              label="Professional bio"
              htmlFor="bio"
              error={errors.bio?.message}
            >
              <div className="relative">
                <FileText
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-3.5 text-slate-400 dark:text-[#8e84a8]"
                />
                <textarea
                  id="bio"
                  rows={4}
                  {...register("bio")}
                  placeholder="Tell employers about your experience, achievements, and career goals..."
                  className="w-full resize-y rounded-xl border border-slate-200/80 bg-white/80 py-3 pl-10 pr-3 text-sm leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-violet-300 focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-[#302842] dark:bg-[#211b32]/80 dark:text-[#f1eefb] dark:placeholder:text-[#766d8e] dark:hover:border-violet-400/50 dark:focus:border-violet-400 dark:focus:ring-violet-400/10"
                />
              </div>
            </Field>
          </section>

          <footer className="flex flex-col gap-4 border-t border-slate-100 pt-6 dark:border-[#302842] sm:flex-row sm:items-center sm:justify-between">
            <div className="min-h-5 text-sm" aria-live="polite">
              {mutation.isError && (
                <p className="flex items-center gap-2 font-medium text-rose-500">
                  <AlertCircle size={16} />
                  Failed to save profile. Please try again.
                </p>
              )}

              {mutation.isSuccess && (
                <p className="flex items-center gap-2 font-medium text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 size={16} />
                  Profile updated successfully!
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={mutation.isPending}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:bg-violet-500 hover:shadow-violet-600/30 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 sm:w-auto"
            >
              {mutation.isPending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Saving profile...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={16} />
                  <span>Save profile</span>
                </>
              )}
            </button>
          </footer>
        </form>
      </div>
    </section>
  );
}