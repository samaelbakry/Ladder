"use client";

import React, { useState } from "react";
import { AlertCircle, Loader2, Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useFetch } from "@/hooks/useFetch";
import { filterJobs, getAllJobs, searchForJob } from "@/services/jobs";
import { JobsResponse } from "@/types/jobs";

import SearchResults from "./SearchResults";
import EmptySearchResults from "./EmptySearchResults";
import JobFilter from "./JobFilter";
import CardSkeleton from "../skeletons/CardSkeleton";

export function JobSearchPanel() {
  const [inputValue, setInputValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [filter, setFilter] = useState("");

  const {
    data,
    isLoading: loading,
    error,
  } = useFetch<JobsResponse>({
    queryKey: ["getJobs", searchQuery, filter],
    queryFn: () => {
      if (filter) {
        return filterJobs(filter);
      }

      if (searchQuery.trim()) {
        return searchForJob(searchQuery.trim());
      }

      return getAllJobs();
    },
  });

  const jobs = data?.jobs ?? [];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFilter("");
    setHasSearched(true);
    setSearchQuery(inputValue.trim());
  };

  const handleFilterChange = (value: string) => {
    setFilter((current) => (current === value ? "" : value));
    setHasSearched(true);
  };

  const handleClear = () => {
    setInputValue("");
    setSearchQuery("");
    setHasSearched(false);
    setFilter("");
  };

  const errorMessage =
    error instanceof Error
      ? error.message
      : typeof error === "string"
        ? error
        : null;

  return (
    <div className="w-full space-y-7">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="group flex min-h-14 flex-1 items-center rounded-2xl border border-slate-200/80 bg-white px-4 transition-all focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-slate-800 dark:bg-slate-900/80 dark:focus-within:border-violet-400/60">
            <Search className="mr-3 size-5 shrink-0 text-slate-400 transition-colors group-focus-within:text-violet-600 dark:group-focus-within:text-violet-300" />

            <Input
              type="text"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              placeholder="Job title, skill, or location"
              aria-label="Search jobs by title, skill, or location"
              className="h-12 border-0 bg-transparent px-0 text-sm shadow-none placeholder:text-slate-400 focus-visible:ring-0 dark:text-slate-100"
            />

            {inputValue && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear search"
                className="ml-2 flex size-8 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="h-14 rounded-2xl bg-violet-700 px-7 text-sm font-semibold text-white shadow-lg shadow-violet-950/15 transition hover:bg-violet-800 active:scale-[0.98] dark:bg-violet-500 dark:text-slate-950 dark:hover:bg-violet-400"
          >
            {loading ? (
              <Loader2 className="mr-2 size-4 animate-spin" />
            ) : (
              <Search className="mr-2 size-4" />
            )}
            Search jobs
          </Button>
        </div>

        <JobFilter filter={filter} onFilterChange={handleFilterChange} />
      </form>

      <div className="border-t border-slate-200/70 pt-6 dark:border-slate-800">
        {errorMessage && (
          <div className="flex items-start gap-3 rounded-2xl border border-red-200/80 bg-red-50/80 px-4 py-3 text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            <p className="text-sm font-medium">{errorMessage}</p>
          </div>
        )}

        {hasSearched && jobs.length === 0 && !loading && !errorMessage && (
          <EmptySearchResults />
        )}

        {loading && (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <CardSkeleton key={index} />
            ))}
          </div>
        )}

        {!loading && jobs.length > 0 && (
          <div className="mt-2">
            <SearchResults loading={loading} jobs={jobs} />
          </div>
        )}
      </div>
    </div>
  );
}