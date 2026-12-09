"use client";

import { useState } from "react";

import {
  FaMagnifyingGlass,
  FaFilter,
  FaArrowRotateLeft,
  FaGithub,
  FaCode,
  FaStar,
  FaChevronDown,
} from "react-icons/fa6";

import type { GitHubRepository } from "@/types/github";

import RepositoryCard from "../RepositoryCard";

type RepositoryExplorerProps = {
  repositories: readonly GitHubRepository[];
};

type SortOption =
  | "recently-updated"
  | "newest"
  | "oldest"
  | "most-stars"
  | "alphabetical";

const INITIAL_VISIBLE_COUNT = 6;

const selectClassName =
  "w-full border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary";

export default function RepositoryExplorer({
  repositories,
}: RepositoryExplorerProps) {
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("all");

  const [sort, setSort] = useState<SortOption>("recently-updated");

  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const languages = Array.from(
    new Set(
      repositories
        .map((repository) => repository.language)
        .filter((value): value is string => value !== null),
    ),
  ).sort((a, b) => a.localeCompare(b));

  const totalStars = repositories.reduce(
    (total, repository) => total + repository.stargazers_count,
    0,
  );

  const normalizedSearch = search.trim().toLowerCase();

  const filteredRepositories = repositories
    .filter((repository) => {
      const searchableContent = [
        repository.name,
        repository.description ?? "",
        repository.language ?? "",
        ...repository.topics,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableContent.includes(normalizedSearch);

      const matchesLanguage =
        language === "all" || repository.language === language;

      return matchesSearch && matchesLanguage;
    })
    .sort((a, b) => {
      switch (sort) {
        case "newest":
          return b.created_at.localeCompare(a.created_at);

        case "oldest":
          return a.created_at.localeCompare(b.created_at);

        case "most-stars":
          return (
            b.stargazers_count - a.stargazers_count ||
            a.name.localeCompare(b.name)
          );

        case "alphabetical":
          return a.name.localeCompare(b.name);

        case "recently-updated":
        default:
          return b.updated_at.localeCompare(a.updated_at);
      }
    });

  const visibleRepositories = filteredRepositories.slice(0, visibleCount);

  const resetFilters = () => {
    setSearch("");
    setLanguage("all");
    setSort("recently-updated");
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  return (
    <div>
      {/* Network telemetry */}

      <dl className='grid grid-cols-1 gap-px border-b border-border bg-border sm:grid-cols-3'>
        <div className='bg-background p-5'>
          <dt className='flex items-center gap-2 text-xs tracking-widest text-muted'>
            <FaGithub aria-hidden='true' className='text-primary' />
            REPOSITORIES
          </dt>

          <dd className='mt-3 font-orbitron text-2xl font-bold text-primary'>
            {String(repositories.length).padStart(3, "0")}
          </dd>
        </div>

        <div className='bg-background p-5'>
          <dt className='flex items-center gap-2 text-xs tracking-widest text-muted'>
            <FaCode aria-hidden='true' className='text-secondary' />
            LANGUAGES
          </dt>

          <dd className='mt-3 font-orbitron text-2xl font-bold text-secondary'>
            {String(languages.length).padStart(3, "0")}
          </dd>
        </div>

        <div className='bg-background p-5'>
          <dt className='flex items-center gap-2 text-xs tracking-widest text-muted'>
            <FaStar aria-hidden='true' className='text-warning' />
            TOTAL_STARS
          </dt>

          <dd className='mt-3 font-orbitron text-2xl font-bold text-warning'>
            {String(totalStars).padStart(3, "0")}
          </dd>
        </div>
      </dl>

      {/* Repository filters */}

      <div className='space-y-5 border-b border-border p-5 sm:p-6'>
        <div className='flex items-center gap-3 text-xs tracking-widest text-primary'>
          <FaFilter aria-hidden='true' />
          NETWORK_FILTERS
        </div>

        <div className='grid gap-4 lg:grid-cols-[2fr_1fr_1fr]'>
          <label className='min-w-0 space-y-2'>
            <span className='block text-xs tracking-wider text-muted'>
              SEARCH_QUERY
            </span>

            <div className='relative'>
              <FaMagnifyingGlass
                aria-hidden='true'
                className='pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary'
              />

              <input
                type='search'
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setVisibleCount(INITIAL_VISIBLE_COUNT);
                }}
                placeholder='Search repositories...'
                className='w-full border border-border bg-background py-3 pl-11 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-primary'
              />
            </div>
          </label>

          <label className='min-w-0 space-y-2'>
            <span className='block text-xs tracking-wider text-muted'>
              LANGUAGE
            </span>

            <select
              value={language}
              onChange={(event) => {
                setLanguage(event.target.value);
                setVisibleCount(INITIAL_VISIBLE_COUNT);
              }}
              className={selectClassName}
            >
              <option value='all'>ALL_LANGUAGES</option>

              {languages.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className='min-w-0 space-y-2'>
            <span className='block text-xs tracking-wider text-muted'>
              SORT_BY
            </span>

            <select
              value={sort}
              onChange={(event) => {
                setSort(event.target.value as SortOption);
                setVisibleCount(INITIAL_VISIBLE_COUNT);
              }}
              className={selectClassName}
            >
              <option value='recently-updated'>Recently updated</option>

              <option value='newest'>Newest</option>
              <option value='oldest'>Oldest</option>
              <option value='most-stars'>Most stars</option>
              <option value='alphabetical'>Alphabetical</option>
            </select>
          </label>
        </div>

        <div className='flex flex-wrap items-center justify-between gap-4'>
          <p aria-live='polite' className='text-xs tracking-wider text-muted'>
            MATCHES:{" "}
            <span className='text-primary'>
              {String(filteredRepositories.length).padStart(3, "0")}
            </span>
          </p>

          <button
            type='button'
            onClick={resetFilters}
            className='flex cursor-pointer items-center gap-2 text-xs tracking-wider text-primary transition-colors hover:text-secondary'
          >
            <FaArrowRotateLeft aria-hidden='true' />
            RESET_FILTERS
          </button>
        </div>
      </div>

      {/* Repository results */}

      <div className='p-5 sm:p-6'>
        {visibleRepositories.length > 0 ? (
          <div className='grid gap-5 md:grid-cols-2 xl:grid-cols-3'>
            {visibleRepositories.map((repository) => (
              <RepositoryCard key={repository.id} repository={repository} />
            ))}
          </div>
        ) : (
          <div className='flex flex-col items-center gap-4 border border-dashed border-border py-12 text-center'>
            <FaMagnifyingGlass
              aria-hidden='true'
              className='text-3xl text-muted'
            />

            <p className='tracking-widest text-warning'>
              NO_REPOSITORIES_FOUND
            </p>

            <p className='text-sm text-muted'>
              No source records match the current filters.
            </p>

            <button
              type='button'
              onClick={resetFilters}
              className='cursor-pointer border border-primary/30 px-4 py-2 text-xs tracking-wider text-primary transition-colors hover:bg-primary/10'
            >
              RESET_FILTERS
            </button>
          </div>
        )}

        {/* Progressive display */}

        {visibleCount < filteredRepositories.length && (
          <div className='mt-6 flex justify-center'>
            <button
              type='button'
              onClick={() =>
                setVisibleCount((current) => current + INITIAL_VISIBLE_COUNT)
              }
              className='flex cursor-pointer items-center gap-3 border border-primary/30 px-6 py-3 text-xs tracking-widest text-primary transition-colors hover:bg-primary/10'
            >
              LOAD_MORE_RECORDS
              <FaChevronDown aria-hidden='true' />
            </button>
          </div>
        )}
      </div>

      {/* Network footer */}

      <div className='flex flex-wrap items-center justify-between gap-4 border-t border-border px-5 py-3 text-xs tracking-wider text-muted'>
        <span>
          DISPLAYING: {visibleRepositories.length} /{" "}
          {filteredRepositories.length}
        </span>

        <span className='text-primary'>NETWORK_SCAN_COMPLETE_</span>
      </div>
    </div>
  );
}
