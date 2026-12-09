"use client";

import { useState } from "react";
import {
  FaMagnifyingGlass,
  FaDatabase,
  FaFilter,
  FaXmark,
} from "react-icons/fa6";

import type { Article } from "@/types/article";
import ArchiveCard from "@/components/archives/ArchiveCard";

type ArchiveExplorerProps = {
  articles: readonly Article[];
};

type SortOrder = "newest" | "oldest";

export default function ArchiveExplorer({ articles }: ArchiveExplorerProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");

  const categories = [
    "ALL",
    ...new Set(articles.map((article) => article.category)),
  ];

  const normalizedSearch = search.trim().toLowerCase();

  const filteredArticles = articles
    .filter((article) => {
      const matchesCategory =
        category === "ALL" || article.category === category;

      const searchableContent = [
        article.id,
        article.title,
        article.excerpt,
        article.category,
        ...article.tags,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableContent.includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) =>
      sortOrder === "newest"
        ? b.date.localeCompare(a.date)
        : a.date.localeCompare(b.date),
    );

  const resetFilters = () => {
    setSearch("");
    setCategory("ALL");
    setSortOrder("newest");
  };

  return (
    <section aria-label='Explore knowledge archives' className='mt-5'>
      {/* Search and filters */}

      <div className='cyber-panel p-4 sm:p-5'>
        <div className='mb-3 flex items-center gap-3 text-sm tracking-widest text-primary'>
          <FaMagnifyingGlass aria-hidden='true' />
          DATABASE_QUERY
        </div>

        <label
          htmlFor='archive-search'
          className='mb-2 block text-xs tracking-widest text-muted'
        >
          SEARCH_QUERY
        </label>

        <div className='flex items-center gap-3 border border-primary/30 bg-black/50 px-4 focus-within:border-primary'>
          <span aria-hidden='true' className='text-primary'>
            &gt;
          </span>

          <input
            id='archive-search'
            type='search'
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder='Search the knowledge database...'
            className='min-w-0 flex-1 bg-transparent py-3 text-primary outline-none placeholder:text-muted/60'
          />

          {search && (
            <button
              type='button'
              aria-label='Clear search'
              onClick={() => setSearch("")}
              className='cursor-pointer text-muted transition-colors hover:text-primary'
            >
              <FaXmark aria-hidden='true' />
            </button>
          )}
        </div>

        {/* Category filters */}

        <div className='mt-4'>
          <div className='mb-3 flex items-center gap-2 text-xs tracking-widest text-muted'>
            <FaFilter aria-hidden='true' />
            FILTER_BY_CATEGORY
          </div>

          <div className='flex flex-wrap gap-3'>
            {categories.map((item) => (
              <button
                key={item}
                type='button'
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`cursor-pointer border px-4 py-2 text-xs tracking-wider transition-colors ${
                  category === item
                    ? "border-primary bg-primary/15 text-primary shadow-neon-green"
                    : "border-border text-muted hover:border-primary/40 hover:text-primary"
                }`}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Database statistics */}

      <div className='my-4 flex flex-wrap items-center justify-between gap-4 border-y border-primary/15 py-3 text-xs tracking-widest'>
        <div aria-live='polite' className='flex items-center gap-3 text-muted'>
          <FaDatabase aria-hidden='true' className='text-primary' />
          RECORDS_FOUND:
          <span className='text-lg text-primary'>
            {String(filteredArticles.length).padStart(3, "0")}
          </span>
          <span>/ {String(articles.length).padStart(3, "0")}</span>
        </div>

        <div className='flex items-center gap-3'>
          <label htmlFor='archive-sort' className='text-muted'>
            SORT:
          </label>

          <select
            id='archive-sort'
            value={sortOrder}
            onChange={(event) =>
              setSortOrder(
                event.target.value === "oldest" ? "oldest" : "newest",
              )
            }
            className='cursor-pointer border border-primary/20 bg-background px-3 py-2 text-primary'
          >
            <option value='newest'>NEWEST_FIRST</option>

            <option value='oldest'>OLDEST_FIRST</option>
          </select>
        </div>
      </div>

      {/* Archive records */}

      {filteredArticles.length > 0 ? (
        <div className='grid gap-6 md:grid-cols-2 xl:grid-cols-3'>
          {filteredArticles.map((article) => (
            <ArchiveCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className='cyber-panel py-16 text-center'>
          <FaDatabase
            aria-hidden='true'
            className='mx-auto mb-6 text-5xl text-primary/30'
          />

          <h2 className='font-orbitron text-xl text-primary'>
            NO_RECORDS_FOUND
          </h2>

          <p className='mt-4 text-muted'>
            Your query returned no matching records.
          </p>

          <button
            type='button'
            onClick={resetFilters}
            className='mt-6 cursor-pointer border border-primary/40 px-6 py-3 text-sm text-primary transition-colors hover:bg-primary/10'
          >
            RESET_QUERY
          </button>
        </div>
      )}

      {/* Database footer */}

      <div className='mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-primary/20 py-5 text-xs tracking-widest text-muted'>
        <span>
          DATABASE: <span className='text-primary'>CONNECTED</span>
        </span>

        <span className='text-primary/70'>END_OF_RECORDS_</span>
      </div>
    </section>
  );
}
