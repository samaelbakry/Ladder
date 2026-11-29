"use client";

import { Globe, MessageSquare, Share2 } from "lucide-react";
import { useAppSelector } from "@/store/hooks/redux-hooks";
import { selectedUser } from "@/store/slices/authSlice";
import Logo from "../ui/Logo";
import Link from "next/link";

export default function Footer() {
  const role = useAppSelector(selectedUser)?.role;
  const isJobSeeker = role === "job_seeker";

  const theme = isJobSeeker
    ? {
        border: "border-violet-100 dark:border-violet-900/30",
        background: "bg-[#faf9ff] dark:bg-[#0b0915]",
        text: "text-slate-500 dark:text-slate-400",
        link: "text-slate-600 hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-300",
        divider: "border-violet-100/80 dark:border-violet-900/30",
        muted: "text-slate-400 dark:text-slate-500",
        icon: "hover:text-violet-600 dark:hover:text-violet-300",
        status: "border-violet-100 bg-violet-50/70 dark:border-violet-900/40 dark:bg-violet-950/20",
        statusText: "text-violet-700 dark:text-violet-300",
      }
    : {
        border: "border-slate-200 dark:border-slate-800",
        background: "bg-white dark:bg-slate-950",
        text: "text-slate-500 dark:text-slate-400",
        link: "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white",
        divider: "border-slate-100 dark:border-slate-800/80",
        muted: "text-slate-400 dark:text-slate-500",
        icon: "hover:text-slate-600 dark:hover:text-slate-300",
        status: "border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/60",
        statusText: "text-slate-500 dark:text-slate-400",
      };

  return (
    <footer
      className={`border-t py-8 font-sans text-xs transition-colors duration-300 ${theme.border} ${theme.background} ${theme.text}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <div className="flex items-center gap-2">
              <Logo iconOnly size="sm" />
            </div>

            <span className={`hidden sm:inline ${theme.muted}`}>|</span>

            <p className="max-w-md">
              Climb Higher Connect Better
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {[
              { label: "Product", href: "#product" },
              { label: "Resources", href: "#resources" },
              { label: "Company", href: "#company" },
              { label: "Privacy", href: "#privacy" },
              { label: "Terms", href: "#terms" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`transition-colors ${theme.link}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div
          className={`mt-6 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:flex-row ${theme.divider}`}
        >
          <p className={theme.muted}>
            © {new Date().getFullYear()} Ladder Inc. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <div className={`flex items-center gap-3 ${theme.muted}`}>
              <Link
                href="#"
                aria-label="Website"
                className={`transition-colors ${theme.icon}`}
              >
                <Globe size={16} />
              </Link>

              <Link
                href="#"
                aria-label="Social Share"
                className={`transition-colors ${theme.icon}`}
              >
                <Share2 size={16} />
              </Link>

              <Link
                href="#"
                aria-label="Community"
                className={`transition-colors ${theme.icon}`}
              >
                <MessageSquare size={16} />
              </Link>
            </div>

            <div
              className={`flex items-center gap-2 rounded-full border px-2.5 py-1 text-[11px] ${theme.status} ${theme.statusText}`}
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>

              <span>All systems operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}