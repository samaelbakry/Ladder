"use client";

import { navLinks } from "@/constants/constants";
import { useAppSelector } from "@/store/hooks/redux-hooks";
import {
  selectedAuthenticated,
  selectedUser,
} from "@/store/slices/authSlice";
import type { LucideIcon } from "lucide-react";
import {
  Bookmark,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesCombined,
  LayoutDashboard,
  Menu,
  Search,
  X
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LogoutButton from "../ui/authUI/LogoutButton";
import Logo from "../ui/Logo";
import Appearance from "./Appearance";

const iconMap: Record<string, LucideIcon> = {
  Search,
  Jobs: BriefcaseBusiness,
  Saved: Bookmark,
  Dashboard: LayoutDashboard,
  Feed: ChartNoAxesCombined,
  "Post Job": BriefcaseBusiness,
  Companies: Building2,
};

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const authenticated = useAppSelector(selectedAuthenticated);
  const role = useAppSelector(selectedUser)?.role;
  const pathname = usePathname();

  const isJobSeeker = role === "job_seeker";
  const links =
    role === "employer" ? navLinks.employer : navLinks.job_seeker;

  const isActiveLink = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  if (!authenticated) return null;

  const colors = isJobSeeker
    ? {
        surface:
          "bg-white/90 dark:bg-[#151124]/95",
        border:
          "border-violet-100/80 dark:border-violet-900/40",
        active:
          "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20",
        inactive:
          "text-slate-500 hover:bg-violet-50 hover:text-violet-700 dark:text-slate-400 dark:hover:bg-violet-950/40 dark:hover:text-violet-300",
        icon:
          "text-violet-600 dark:text-violet-300",
        accent:
          "bg-gradient-to-b from-violet-500/10 via-indigo-500/5 to-transparent",
        button:
          "bg-violet-50 text-violet-700 hover:bg-violet-100 dark:bg-violet-950/30 dark:text-violet-300 dark:hover:bg-violet-950/50",
      }
    : {
        surface:
          "bg-white/90 dark:bg-slate-950/95",
        border:
          "border-slate-200/80 dark:border-slate-800",
        active:
          "bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-lg shadow-blue-900/20",
        inactive:
          "text-slate-500 hover:bg-blue-50 hover:text-blue-700 dark:text-slate-400 dark:hover:bg-blue-950/40 dark:hover:text-blue-300",
        icon:
          "text-blue-600 dark:text-blue-300",
        accent:
          "bg-gradient-to-b from-blue-500/10 via-indigo-500/5 to-transparent",
        button:
          "bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-950/30 dark:text-blue-300 dark:hover:bg-blue-950/50",
      };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation"
        aria-expanded={isOpen}
        className={`fixed left-4 top-4 z-40 flex h-11 w-11 items-center justify-center rounded-2xl border ${colors.border} ${colors.surface} ${colors.icon} shadow-lg shadow-violet-950/[0.06] backdrop-blur-xl transition active:scale-95 lg:hidden`}
      >
        <Menu className="h-5 w-5" />
      </button>

      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        aria-label="Sidebar navigation"
        className={`fixed left-3 top-4 bottom-4 z-50 flex w-[68px] flex-col items-center overflow-visible rounded-[28px] border ${colors.border} ${colors.surface} py-4 text-slate-900 shadow-2xl shadow-violet-950/[0.08] backdrop-blur-2xl transition-transform duration-300 dark:text-slate-100 dark:shadow-black/30 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-[120%]"
        }`}
      >
        <div
          className={`pointer-events-none absolute inset-0 rounded-[28px] ${colors.accent}`}
        />

        
        <div className="mt-2 mb-10">
        <Logo iconOnly/>
        </div>

        <nav
          aria-label="Main navigation"
          className="relative flex w-full flex-1 flex-col items-center gap-2"
        >
          {links.map((link) => {
            const isActive = isActiveLink(link.href);
            const Icon = iconMap[link.label] ?? LayoutDashboard;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                title={link.label}
                aria-label={link.label}
                aria-current={isActive ? "page" : undefined}
                className={`group relative flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 ${
                  isActive ? colors.active : colors.inactive
                }`}
              >
                {isActive && (
                  <span className="absolute -left-3 h-5 w-1 rounded-r-full bg-violet-600 dark:bg-violet-400" />
                )}

                <Icon
                  className="h-[21px] w-[21px]"
                  strokeWidth={1.8}
                />

                <span
                  className={`pointer-events-none absolute left-[52px] z-50 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium opacity-0 shadow-xl transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100 ${
                    isJobSeeker
                      ? "bg-violet-950 text-white dark:bg-violet-100 dark:text-violet-950"
                      : "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="relative mt-4 flex w-full shrink-0 flex-col items-center gap-2">
          <Link
            href="/"
            title="Resources"
            aria-label="Resources"
            className={`flex h-10 w-10 items-center justify-center rounded-xl ${colors.inactive}`}
          >
            <BookOpen className="h-[21px] w-[21px]" strokeWidth={1.8} />
          </Link>

          <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${colors.inactive}`}>
            <Appearance />
          </div>

          <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${colors.inactive}`}>
            <LogoutButton />
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close navigation"
            className={`mt-2 flex h-10 w-10 items-center justify-center rounded-xl ${colors.inactive} lg:hidden`}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </aside>
    </>
  );
}