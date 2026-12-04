import { CheckCircle2, Clock, Handshake, Video, XCircle } from "lucide-react";

// job_seeker dashboard 
export const getStatusBadge = (status: string) => {
  const normalized = status?.toLowerCase() ?? "pending";

  switch (normalized) {
    case "applied":
      return {
        label: "Applied",
        icon: CheckCircle2,
        className: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
      };
    case "interview":
      return {
        label: "Interview",
        icon: Video,
        className: "bg-purple-50 text-purple-700 ring-purple-600/20",
      };
    case "rejected":
      return {
        label: "Rejected",
        icon: XCircle,
        className: "bg-rose-50 text-rose-700 ring-rose-600/20",
      };
    case "offer":
      return {
        label: "Offer",
        icon: Handshake ,
        className: "bg-rose-50 text-rose-700 ring-rose-600/20",
      };
    default:
      return {
        label: "Reviewing",
        icon: Clock,
        className: "bg-amber-50 text-amber-700 ring-amber-600/20",
      };
  }
};

// employer application status 
export const getApplictaionStatusBadge = (status: string) => {
  switch (status) {
    case "Applied":
      return "bg-blue-50 text-blue-700 ring-blue-600/20";

    case "Reviewing":
      return "bg-yellow-50 text-yellow-700 ring-yellow-600/20";

    case "Interview":
      return "bg-purple-50 text-purple-700 ring-purple-600/20";

    case "Offer":
      return "bg-emerald-50 text-emerald-700 ring-emerald-600/20";

    case "Rejected":
      return "bg-red-50 text-red-700 ring-red-600/20";

    default:
      return "bg-gray-50 text-gray-700 ring-gray-600/20";
  }
};

// navbar links 
export const navLinks = {
  job_seeker: [
    { href: "/jobSeeker/search", label: "Search" },
    { href: "/jobSeeker/jobs", label: "Jobs" },
    { href: "/jobSeeker/saved", label: "Saved" },
    { href: "/jobSeeker/dashboard", label: "Dashboard" },
  ],
  employer: [
    { href: "/employer/feed", label: "Feed" },
    { href: "/employer/postJob", label: "Post Job" },
    { href: "/employer/companies", label: "Companies" },
    { href: "/employer/dashboard", label: "Dashboard" },
  ],
};


// landing page 
export const heroContent = {
  job_seeker: {
    title: "Stop Chasing. Start Tracking.",
    highlight: "Your Dream Job Is Closer Than You Think.",
    description:
      "Every application, interview, and follow-up in one sleek dashboard. No more spreadsheets, no more missed replies, just a clear path to your next offer.",
    button: "Jump Into My Dashboard",
    href: "/jobSeeker/dashboard",
  },
  employer: {
    title: "Find the One.",
    highlight: "Hire Without the Hassle.",
    description:
      "Post roles, sort through applicants, and move great candidates forward, all from one powerful hub. Less juggling, more hiring.",
    button: "Enter Hiring Hub",
    href: "/employer/dashboard",
  },
};

