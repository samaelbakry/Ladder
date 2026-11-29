"use client";

import { navLinks } from "@/constants/constants";
import { useAppSelector } from "@/store/hooks/redux-hooks";
import { selectedAuthenticated, selectedUser } from "@/store/slices/authSlice";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LogoutButton from "../ui/authUI/LogoutButton";
import Appearance from "./Appearance";
import Logo from "../ui/Logo";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const authenticated = useAppSelector(selectedAuthenticated);
  const role = useAppSelector(selectedUser)?.role;

  const isEmployer = role === "employer";
  const isJobSeeker = role === "job_seeker";
  const links = isEmployer ? navLinks.employer : navLinks.job_seeker;

  const pathname = usePathname();

  const isActiveLink = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  const headerClass = isJobSeeker
    ? isScrolled
      ? "border-violet-200/70 bg-[#faf9ff] shadow-violet-950/[0.04] dark:border-violet-900/40 dark:bg-[#0b0915]"
      : "border-transparent bg-white/75 dark:bg-[#0b0915]"
    : isScrolled
      ? "border-slate-200/70 bg-white/85 shadow dark:border-slate-800/70 dark:bg-slate-950/85"
      : "border-transparent bg-white/70 dark:bg-slate-950/70";

  const navContainerClass = isJobSeeker
    ? "border-violet-100 bg-violet-50/70 dark:border-violet-900/40 dark:bg-violet-950/20"
    : "border-slate-200/70 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/60";

  const activeLinkClass = isJobSeeker
    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/20 dark:from-violet-500 dark:to-indigo-500"
    : "bg-white text-indigo-700 shadow-sm dark:bg-slate-800 dark:text-indigo-400";

  const inactiveLinkClass = isJobSeeker
    ? "text-slate-600 hover:bg-white/80 hover:text-violet-700 dark:text-slate-400 dark:hover:bg-violet-950/40 dark:hover:text-violet-300"
    : "text-slate-500 hover:bg-white/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-white";

  const mobileMenuClass = isJobSeeker
    ? "border-violet-100 bg-violet-50/80 shadow-violet-950/[0.04] dark:border-violet-900/40 dark:bg-[#151124]"
    : "border-slate-200/70 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/60";

  const mobileButtonClass = isJobSeeker
    ? "border-violet-100 bg-white text-violet-700 hover:bg-violet-50 dark:border-violet-900/40 dark:bg-violet-950/30 dark:text-violet-300 dark:hover:bg-violet-950/50"
    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200";

  const registerButtonClass = isJobSeeker
    ? "bg-gradient-to-r from-violet-600 to-indigo-600 shadow-violet-500/20 hover:from-violet-700 hover:to-indigo-700"
    : "bg-[#1E3A8A] shadow-blue-900/10 hover:bg-[#172554]";

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 border-b backdrop-blur-2xl transition-all duration-300 ease-in-out ${
        isScrolled ? "shadow-md" : ""
      } ${headerClass}`}
    >
      <div
        className={`mx-auto max-w-7xl px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          isScrolled ? "py-3" : "py-4"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={closeMenu}
            className="group flex shrink-0 items-center gap-2.5"
          >
            <Logo size="sm" />
          </Link>

          {authenticated && (
            <nav
              className={`hidden items-center gap-1 rounded-2xl border p-1 md:flex ${navContainerClass}`}
            >
              {links.map((link) => {
                const isActive = isActiveLink(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
                      isActive ? activeLinkClass : inactiveLinkClass
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          )}

          {authenticated ? (
            <div className="hidden items-center gap-2 md:flex">
              <Appearance />
              <LogoutButton />
            </div>
          ) : (
            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                href="/login"
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold shadow-xs transition-all active:scale-[0.98] sm:px-5 ${
                  isJobSeeker
                    ? "border-violet-100 bg-white text-violet-700 hover:border-violet-200 hover:bg-violet-50 dark:border-violet-900/40 dark:bg-violet-950/20 dark:text-violet-300 dark:hover:bg-violet-950/40"
                    : "border-slate-200 bg-white text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-900 dark:hover:bg-indigo-950/40 dark:hover:text-indigo-400"
                }`}
              >
                Login
              </Link>

              <Link
                href="/register"
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all active:scale-[0.98] sm:px-5 ${registerButtonClass}`}
              >
                <span className="hidden sm:inline">Create Account</span>
                <span className="sm:hidden">Sign Up</span>
              </Link>

              <Appearance />
            </div>
          )}

          {authenticated && (
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className={`ml-2 flex h-10 w-10 items-center justify-center rounded-xl border shadow-sm transition-all active:scale-95 md:hidden ${mobileButtonClass}`}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          )}
        </div>

        {authenticated && (
          <div
            className={`grid overflow-hidden transition-all duration-300 ease-out md:hidden ${
              isMenuOpen
                ? "mt-3 grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0">
              <div
                className={`rounded-2xl border p-1.5 shadow-sm ${mobileMenuClass}`}
              >
                <nav className="flex flex-col gap-1">
                  {links.map((link) => {
                    const isActive = isActiveLink(link.href);

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={closeMenu}
                        className={`rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                          isActive ? activeLinkClass : inactiveLinkClass
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}

                  <div
                    className={`mt-1 flex items-center gap-2 border-t pt-2 ${
                      isJobSeeker
                        ? "border-violet-100 dark:border-violet-900/40"
                        : "border-slate-200/70 dark:border-slate-800"
                    }`}
                  >
                    <LogoutButton />
                    <Appearance />
                  </div>
                </nav>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
