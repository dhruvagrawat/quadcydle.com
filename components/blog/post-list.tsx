"use client";

import classNames from "classnames";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { BlogPost } from "../../types/blog";
import { EASE, Reveal } from "../motion/reveal";
import { PostCover } from "./post-cover";

const date = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/**
 * Journal index: a lead story, category filters + search, then an editorial
 * list of everything else.
 */
export function PostList({ posts, categories }: { posts: BlogPost[]; categories: string[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const [lead, ...rest] = posts;
  const filtering = category !== "All" || query.trim() !== "";

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (filtering ? posts : rest).filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q || `${p.title} ${p.excerpt} ${p.tags.join(" ")}`.toLowerCase().includes(q))
    );
  }, [posts, rest, category, query, filtering]);

  return (
    <div className="px-6 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto max-w-site">
        {lead && !filtering && (
          <Reveal>
            <Link
              href={`/blog/${lead.slug}`}
              className="group mb-20 grid gap-8 rounded-2xl border border-line bg-ink-50 p-3 transition-colors hover:border-white/15 md:grid-cols-[1.2fr_1fr] md:items-center md:gap-12 md:pr-12"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-ink-100">
                <PostCover post={lead} size="lg" />
                <span className="absolute left-5 top-5 rounded-md border border-white/10 bg-ink/80 px-2.5 py-1 text-xs font-medium text-bone backdrop-blur">
                  Latest
                </span>
              </div>
              <div className="px-4 pb-6 md:px-0 md:pb-0">
                <p className="eyebrow mb-4">
                  {lead.category} · {lead.readTime}
                </p>
                <h2 className="text-3xl font-semibold leading-tight tracking-[-0.025em] md:text-4xl">
                  {lead.title}
                </h2>
                <p className="mt-4 text-md leading-relaxed text-bone/60">{lead.excerpt}</p>
                <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-bone">
                  Read the article <span aria-hidden>→</span>
                </p>
              </div>
            </Link>
          </Reveal>
        )}

        {/* Filters */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 md:mx-0 md:flex-wrap md:px-0">
            {["All", ...categories].map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={classNames(
                  "relative shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-sm transition-colors",
                  category === c ? "border-white/15 text-bone" : "border-line text-bone/60 hover:text-bone"
                )}
              >
                {category === c && (
                  <motion.span
                    layoutId="blog-cat"
                    className="absolute inset-0 rounded-md bg-white/[0.08]"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
          <label className="flex items-center gap-3 border-b border-line pb-2 focus-within:border-white/40 md:w-[32rem]">
            <span className="sr-only">Search articles</span>
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-bone/55" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
              className="w-full bg-transparent text-md text-bone placeholder:text-bone/30 focus:outline-none"
            />
          </label>
        </div>

        <ul className="border-t border-line">
          <AnimatePresence initial={false} mode="popLayout">
            {results.map((post) => (
              <motion.li
                key={post.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid gap-2 border-b border-line py-6 md:grid-cols-[16rem_1fr_auto] md:items-baseline md:gap-10"
                >
                  <span className="text-sm text-grey">{post.category}</span>
                  <span>
                    <span className="block text-xl font-medium tracking-[-0.01em] text-bone/90 transition-colors group-hover:text-white">
                      {post.title}
                    </span>
                    <span className="mt-3 block max-w-[72rem] text-md leading-relaxed text-bone/50 md:hidden">
                      {post.excerpt}
                    </span>
                  </span>
                  <span className="text-sm text-bone/55">
                    {date(post.publishedAt)} · {post.readTime}
                  </span>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {results.length === 0 && (
          <p className="py-16 text-center text-lg text-bone/50">
            No articles match that yet.{" "}
            <button
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="link-underline text-bone"
            >
              Clear filters
            </button>
          </p>
        )}
      </div>

    </div>
  );
}
