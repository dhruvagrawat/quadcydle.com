import Link from "next/link";
import { allPosts } from "../../lib/blog";
import { PostCover } from "../blog/post-cover";
import { Reveal } from "../motion/reveal";

/** The three newest articles, linked from the homepage. */
export function JournalTeaser() {
  const posts = allPosts.slice(0, 3);
  return (
    <section className="border-t border-line px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-site">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">From the journal</p>
            <h2 className="mt-3 text-display-sm font-semibold tracking-[-0.035em]">Straight answers, no jargon.</h2>
          </div>
          <Link href="/blog" className="btn-secondary self-start md:self-auto">
            All articles
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08} className="h-full">
              <Link
                href={`/blog/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-50 transition-colors hover:border-white/15"
              >
                <div className="aspect-[16/10] overflow-hidden bg-ink-100">
                  <PostCover post={p} size="sm" className="transition-opacity duration-300 group-hover:opacity-90" />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <span className="text-xs text-grey">
                    {p.category} · {p.readTime}
                  </span>
                  <span className="text-lg font-semibold leading-snug tracking-[-0.01em]">{p.title}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
