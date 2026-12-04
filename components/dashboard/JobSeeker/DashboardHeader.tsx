"use client";

import { selectedUser, updateUser } from "@/store/slices/authSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks/redux-hooks";
import {
  CalendarDays,
  Pencil,
  Sparkles,
  CheckCircle2,
  X,
  Loader2,
  Camera,
  UserRound,
} from "lucide-react";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  updateUserProfile,
  uploadAvatar,
} from "@/services/jobSeekerProfile";

export default function DashboardHeader() {
  const user = useAppSelector(selectedUser);
  const dispatch = useAppDispatch();

  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [userNameInput, setUserNameInput] = useState(user?.name ?? "");

  const hour = new Date().getHours();
  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 18
        ? "Good Afternoon"
        : "Good Evening";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!userNameInput.trim() && !avatarFile) {
      toast.error("Please change at least one field");
      return;
    }

    try {
      setLoading(true);

      let avatar: string | undefined;

      if (avatarFile) {
        avatar = await uploadAvatar(avatarFile);
      }

      await updateUserProfile(userNameInput, avatar ?? "");

      toast.success("Profile updated successfully");

      dispatch(
        updateUser({
          name: userNameInput,
          ...(avatar && { avatar_url: avatar }),
        }),
      );

      setIsOpen(false);
      setAvatarFile(null);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update profile",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative isolate min-w-0 overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm transition-colors dark:border-[#302842] dark:bg-[#181426]">
      <div className="pointer-events-none absolute -right-16 -top-24 h-56 w-56 rounded-full bg-violet-200/30 blur-3xl dark:bg-violet-500/10" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-indigo-200/25 blur-3xl dark:bg-indigo-500/10" />

      <div className="relative p-4 sm:p-5 lg:p-6">
        <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <div className="relative shrink-0">
              <div className="rounded-2xl bg-gradient-to-br from-violet-500 via-indigo-500 to-purple-500 p-[2px] shadow-md shadow-violet-500/15">
                {user?.avatar_url ? (
                  <div className="h-16 w-16 overflow-hidden rounded-[14px] bg-white sm:h-[72px] sm:w-[72px]">
                    <img
                      src={user.avatar_url}
                      alt={user.name ?? "User"}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-[14px] bg-gradient-to-br from-violet-600 to-indigo-600 text-2xl font-bold text-white sm:h-[72px] sm:w-[72px]">
                    {user?.name?.charAt(0).toUpperCase() ?? "U"}
                  </div>
                )}
              </div>

              <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-white dark:border-[#181426]">
                <CheckCircle2 size={12} strokeWidth={3} />
              </div>
            </div>

            <div className="min-w-0">
              <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-violet-100 bg-violet-50 px-2.5 py-1 text-[10px] font-semibold text-violet-600 dark:border-violet-300/15 dark:bg-violet-400/10 dark:text-violet-200">
                <Sparkles size={11} />
                {greeting}
              </div>

              <h1 className="truncate text-xl font-bold tracking-tight text-slate-950 dark:text-[#f1eefb] sm:text-2xl">
                {user?.name ?? "User"}
              </h1>

              <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-500 dark:text-[#aaa2bd] sm:text-sm">
                Welcome back! Track your applications and discover new
                opportunities.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-[#302842] sm:justify-end sm:border-0 sm:pt-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-[11px] font-medium text-slate-500 dark:border-[#302842] dark:bg-[#211b32]/70 dark:text-[#aaa2bd]">
              <CalendarDays
                size={13}
                className="text-violet-500 dark:text-violet-300"
              />
              <span>
                Member since{" "}
                <span className="font-semibold text-slate-700 dark:text-[#e4def3]">
                  {user?.created_at
                    ? new Date(user.created_at).getFullYear()
                    : "2026"}
                </span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-violet-600 px-4 text-xs font-semibold text-white shadow-sm shadow-violet-600/20 transition hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#181426] sm:text-sm"
            >
              {isOpen ? <X size={15} /> : <Pencil size={15} />}
              {isOpen ? "Close" : "Edit Profile"}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="mt-5 animate-in fade-in-50 slide-in-from-top-2 duration-200">
            <form
              onSubmit={handleSubmit}
              className="overflow-hidden rounded-xl border border-violet-100/80 bg-violet-50/30 dark:border-[#302842] dark:bg-[#100d1c]/40"
            >
              <div className="flex items-center justify-between border-b border-violet-100/80 px-4 py-3 dark:border-[#302842] sm:px-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 text-violet-600 dark:bg-violet-400/10 dark:text-violet-200">
                    <UserRound size={15} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-[#f1eefb]">
                      Edit Profile
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-[#aaa2bd]">
                      Update your name or profile photo.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close profile editor"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-violet-100 hover:text-violet-700 dark:hover:bg-[#302842] dark:hover:text-violet-200"
                >
                  <X size={15} />
                </button>
              </div>

              <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5">
                <div className="min-w-0 space-y-2">
                  <Label
                    htmlFor="avatarUrl"
                    className="text-xs font-semibold text-slate-700 dark:text-[#d8d1e8]"
                  >
                    Profile Avatar
                  </Label>

                  <div className="relative">
                    <Camera
                      size={15}
                      className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-slate-400"
                    />
                    <Input
                      id="avatarUrl"
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setAvatarFile(e.target.files?.[0] ?? null)
                      }
                      className="h-10 cursor-pointer rounded-xl border-slate-200 bg-white pl-9 text-xs shadow-sm file:mr-2 file:rounded-lg file:border-0 file:bg-violet-50 file:px-2 file:py-1 file:text-xs file:font-semibold file:text-violet-600 hover:border-violet-300 dark:border-[#302842] dark:bg-[#211b32] dark:text-[#f1eefb] dark:file:bg-violet-400/10 dark:file:text-violet-200"
                    />
                  </div>
                </div>

                <div className="min-w-0 space-y-2">
                  <Label
                    htmlFor="nameInput"
                    className="text-xs font-semibold text-slate-700 dark:text-[#d8d1e8]"
                  >
                    Display Name
                  </Label>

                  <Input
                    id="nameInput"
                    type="text"
                    placeholder="Enter your full name"
                    value={userNameInput}
                    onChange={(e) => setUserNameInput(e.target.value)}
                    className="h-10 rounded-xl border-slate-200 bg-white text-xs shadow-sm placeholder:text-slate-400 hover:border-violet-300 focus-visible:ring-violet-500 dark:border-[#302842] dark:bg-[#211b32] dark:text-[#f1eefb] dark:placeholder:text-[#827994]"
                  />
                </div>
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-violet-100/80 bg-white/60 px-4 py-3 dark:border-[#302842] dark:bg-[#211b32]/40 sm:flex-row sm:justify-end sm:px-5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsOpen(false)}
                  className="h-9 rounded-xl border-slate-200 px-4 text-xs font-semibold text-slate-600 dark:border-[#403651] dark:bg-[#211b32] dark:text-[#d8d1e8] dark:hover:bg-[#302842]"
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={loading}
                  className="h-9 rounded-xl bg-violet-600 px-4 text-xs font-semibold text-white shadow-sm transition hover:bg-violet-700 dark:bg-violet-300 dark:text-[#211b32] dark:hover:bg-violet-200"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 size={14} className="animate-spin" />
                      Saving...
                    </span>
                  ) : (
                    "Save Changes"
                  )}
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}