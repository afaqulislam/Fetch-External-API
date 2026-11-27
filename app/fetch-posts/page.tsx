"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AmbientBackground, Grain } from "@/components/ambient-background";
import type { ExternalApiResponse, Post } from "@/lib/types";

const SKELETON_ITEMS = Array.from({ length: 8 }, (_, index) => index);

const EASE = "ease-[cubic-bezier(0.32,0.72,0,1)]";

export default function FetchPostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  const loadPosts = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/external", {
        signal,
        cache: "no-store",
      });
      const result: ExternalApiResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.success ? "Request failed." : result.message);
      }

      setPosts(result.data);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }

      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadPosts(controller.signal);

    return () => controller.abort();
  }, [loadPosts]);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return posts;

    return posts.filter((post) =>
      post.title.toLowerCase().includes(normalizedQuery),
    );
  }, [posts, query]);

  return (
    <main className="relative min-h-[100dvh] overflow-hidden bg-[#050507] text-white">
      <AmbientBackground />
      <Grain />

      <div className="relative z-10 mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="animate-fade-up">
            <Link
              href="/"
              className={`group inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.28em] text-purple-300/70 transition-colors duration-500 ${EASE} hover:text-purple-200`}
            >
              <span
                className={`transition-transform duration-500 ${EASE} group-hover:-translate-x-1`}
              >
                &larr;
              </span>
              Back home
            </Link>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
              The feed,
              <span className="block bg-gradient-to-r from-violet-300 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                distilled.
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-purple-100/50 sm:text-base">
              {loading
                ? "Loading posts from the external API…"
                : `${filteredPosts.length} of ${posts.length} posts · cached for 5 minutes`}
            </p>
          </div>

          <div
            className="animate-fade-up flex w-full flex-col gap-3 sm:flex-row lg:w-auto"
            style={{ animationDelay: "120ms" }}
          >
            <div className="flex flex-1 items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] p-1.5 pl-5 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] focus-within:border-purple-400/40 sm:flex-none">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0 text-purple-300/50"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <label htmlFor="post-search" className="sr-only">
                Search posts by title
              </label>
              <input
                id="post-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search posts..."
                className="w-full bg-transparent py-2 text-sm text-white placeholder:text-purple-100/30 focus:outline-none sm:w-44"
              />
            </div>

            <button
              type="button"
              onClick={() => loadPosts()}
              disabled={loading}
              className={`group inline-flex items-center justify-center gap-3 rounded-full bg-purple-500 py-2 pl-5 pr-2 text-sm font-semibold text-white transition-all duration-700 ${EASE} hover:bg-purple-400 hover:shadow-[0_0_36px_-10px_rgba(168,85,247,0.9)] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50`}
            >
              <span>{loading ? "Loading" : "Refresh"}</span>
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-transform duration-700 ${EASE} group-hover:rotate-180`}
              >
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5"
                >
                  <path d="M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6" />
                </svg>
              </span>
            </button>
          </div>
        </div>

        <div className="mt-12 sm:mt-16">
          {error ? (
            <div className="mx-auto max-w-xl animate-fade-up rounded-[2rem] border border-purple-400/20 bg-purple-500/[0.06] p-2">
              <div className="rounded-[calc(2rem-0.5rem)] border border-white/5 bg-[#0a0810] p-8 text-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-400/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-purple-300">
                  Request failed
                </span>
                <p className="mt-5 text-xl font-medium text-white">
                  Could not load posts
                </p>
                <p className="mt-2 text-sm leading-relaxed text-purple-100/50">
                  {error}
                </p>
                <button
                  type="button"
                  onClick={() => loadPosts()}
                  className={`group mt-6 inline-flex items-center gap-3 rounded-full bg-purple-500 py-2 pl-6 pr-2 text-sm font-semibold text-white transition-all duration-700 ${EASE} hover:bg-purple-400 hover:shadow-[0_0_36px_-10px_rgba(168,85,247,0.9)] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0810] active:scale-[0.98]`}
                >
                  <span>Try again</span>
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-transform duration-700 ${EASE} group-hover:translate-x-1`}
                  >
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          ) : loading ? (
            <div
              aria-busy="true"
              aria-label="Loading posts"
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {SKELETON_ITEMS.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.75rem] border border-white/10 bg-white/[0.02] p-1.5"
                >
                  <div className="rounded-[calc(1.75rem-0.375rem)] border border-white/5 bg-[#0a0810] p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                    <div className="skeleton h-5 w-20 rounded-full" />
                    <div className="skeleton mt-4 h-4 w-full rounded-md" />
                    <div className="skeleton mt-2 h-4 w-5/6 rounded-md" />
                    <div className="skeleton mt-4 h-3 w-full rounded" />
                    <div className="skeleton mt-2 h-3 w-4/5 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="mx-auto max-w-xl animate-fade-up rounded-[2rem] border border-purple-400/20 bg-purple-500/[0.06] p-2">
              <div className="rounded-[calc(2rem-0.5rem)] border border-white/5 bg-[#0a0810] p-8 text-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-400/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-purple-300">
                  No results
                </span>
                <p className="mt-5 text-xl font-medium text-white">
                  Nothing to show
                </p>
                <p className="mt-2 text-sm leading-relaxed text-purple-100/50">
                  {query
                    ? `Nothing matches "${query}". Try a different search.`
                    : "The API returned no posts."}
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredPosts.map((post, index) => (
                <article
                  key={post.id}
                  className="animate-fade-up"
                  style={{
                    animationDelay: `${Math.min(index, 11) * 45}ms`,
                  }}
                >
                  <div
                    className={`group h-full rounded-[1.75rem] border border-white/10 bg-white/[0.02] p-1.5 transition-all duration-700 ${EASE} hover:-translate-y-1.5 hover:border-purple-400/30 hover:bg-purple-400/[0.04] hover:shadow-[0_30px_80px_-40px_rgba(168,85,247,0.8)]`}
                  >
                    <div className="flex h-full flex-col rounded-[calc(1.75rem-0.375rem)] border border-white/5 bg-[#0a0810] p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full border border-purple-400/20 bg-purple-400/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-purple-300">
                          Post {post.id}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-purple-400/70 shadow-[0_0_10px_2px_rgba(192,132,252,0.5)]" />
                      </div>

                      <h2 className="mt-4 text-base font-medium capitalize leading-snug text-white/90">
                        {post.title}
                      </h2>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-purple-100/40">
                        {post.body}
                      </p>

                      <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4 text-[10px] uppercase tracking-[0.18em] text-purple-200/30">
                        <span>User {post.userId}</span>
                        <span
                          className={`transition-colors duration-500 ${EASE} group-hover:text-purple-300`}
                        >
                          #{post.id}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
