import { JobSeekerProfile } from "@/types/profileOptimizing";
import {
  Briefcase,
  Calendar,
  Clock,
  Code2,
  Edit2,
  Globe,
  MapPin,
  Sparkles,
  UserRound,
} from "lucide-react";

export default function JobSeekerProfileView({
  profile,
  onEdit,
}: {
  profile: JobSeekerProfile | null;
  onEdit: () => void;
}) {
  const details = [
    {
      label: "Preferred location",
      value: profile?.preferred_location || "Not specified",
      icon: MapPin,
    },
    {
      label: "Work mode",
      value: profile?.work_mode || "Not specified",
      icon: Globe,
    },
    {
      label: "Employment type",
      value: profile?.employment_type || "Not specified",
      icon: Clock,
    },
  ];

  return (
    <section className="relative isolate animate-in fade-in-50 slide-in-from-top-3 duration-300 overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_80px_-36px_rgba(30,20,60,0.25)] dark:border-[#302842] dark:bg-[#181426] dark:shadow-[0_24px_80px_-36px_rgba(0,0,0,0.7)]">
      <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl dark:bg-violet-500/10" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl dark:bg-indigo-500/10" />

      <div className="relative z-10 space-y-8 p-5 sm:p-8 lg:p-9">
        <header className="flex flex-col gap-5 border-b border-slate-100 pb-7 dark:border-[#302842] sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-200/80 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300">
              <Sparkles size={14} />
              Candidate profile
            </div>

            <h1 className="break-words text-2xl font-semibold tracking-tight text-slate-950 dark:text-[#f1eefb] sm:text-3xl">
              {profile?.target_job_title || "Target position not specified"}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {profile?.experience_level && (
                <span className="inline-flex items-center gap-2 rounded-full border border-violet-200/70 bg-violet-50/80 px-3 py-1.5 text-xs font-medium text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300">
                  <Briefcase size={13} />
                  {profile.experience_level}
                </span>
              )}

              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-[#302842] dark:bg-[#211b32] dark:text-[#c4bdd5]">
                <Calendar size={13} className="text-violet-500 dark:text-violet-300" />
                {profile?.experience_years ?? 0}{" "}
                {profile?.experience_years === 1 ? "year" : "years"} experience
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onEdit}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-4 text-sm font-medium text-slate-700 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 focus:outline-none focus:ring-4 focus:ring-violet-500/10 dark:border-[#302842] dark:bg-[#211b32] dark:text-[#d5cfe5] dark:hover:border-violet-400/40 dark:hover:bg-violet-400/10 dark:hover:text-violet-300"
          >
            <Edit2 size={15} />
            Edit profile
          </button>
        </header>

        <section className="space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-[#f1eefb]">
              Work preferences
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-[#8e84a8]">
              Your preferred setup and employment details
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {details.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="flex min-w-0 items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition hover:border-violet-200 hover:bg-violet-50/50 dark:border-[#302842] dark:bg-[#211b32]/70 dark:hover:border-violet-400/20 dark:hover:bg-violet-400/[0.04]"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">
                  <Icon size={18} />
                </div>

                <div className="min-w-0 pt-0.5">
                  <p className="text-xs text-slate-500 dark:text-[#8e84a8]">
                    {label}
                  </p>
                  <p className="mt-1 break-words text-sm font-medium text-slate-800 dark:text-[#e2dced]">
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300">
              <Code2 size={17} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-[#f1eefb]">
                Skills & expertise
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-[#8e84a8]">
                Your key skills and areas of experience
              </p>
            </div>
          </div>

          {profile?.skills && profile.skills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-xl border border-violet-200/70 bg-violet-50/70 px-3.5 py-2 text-sm font-medium text-violet-700 transition hover:border-violet-300 hover:bg-violet-100/70 dark:border-violet-400/20 dark:bg-violet-400/[0.07] dark:text-violet-300 dark:hover:border-violet-400/40 dark:hover:bg-violet-400/10"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-200 px-4 py-5 text-sm text-slate-500 dark:border-[#302842] dark:text-[#8e84a8]">
              No skills listed yet.
            </p>
          )}
        </section>

        <section className="space-y-4 border-t border-slate-100 pt-7 dark:border-[#302842]">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300">
              <UserRound size={17} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-[#f1eefb]">
                About me
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-[#8e84a8]">
                A short introduction for potential employers
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5 dark:border-[#302842] dark:bg-[#211b32]/70">
            <p className="whitespace-pre-line text-sm leading-7 text-slate-600 dark:text-[#c4bdd5]">
              {profile?.bio || "No biography provided."}
            </p>
          </div>
        </section>
      </div>
    </section>
  );
}