"use client"
import Footer from "@/components/shared/Footer";
import Sidebar from "@/components/shared/Sidebar";
import PageTransition from "@/components/shared/PageTransition";
import React from "react";
import { useAppSelector } from "@/store/hooks/redux-hooks";
import { selectedUser } from "@/store/slices/authSlice";

export default function JobseekerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = useAppSelector(selectedUser)
  const role = user?.role;
  const isEmployer = role === "employer";
  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-clip bg-[#fafbff] text-slate-900 selection:bg-violet-500/20 selection:text-violet-950 dark:bg-[#080b14] dark:text-slate-100 dark:selection:text-violet-100">
      <Sidebar />

      <div className="flex min-h-screen flex-1 flex-col lg:pl-2">
        <main className={`relative flex flex-1 flex-col pt-18 lg:pt-0 pb-10 ${isEmployer ? "pl-15" : ""} `}>
          <PageTransition>{children}</PageTransition>
        </main>

        <Footer />
      </div>
    </div>
  );
}
