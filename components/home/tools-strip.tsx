import Link from "next/link";
import { tools } from "../../lib/tools/list";
import { Reveal } from "../motion/reveal";
import { ToolIcon } from "../tools/tool-icon";

/** Homepage band linking to the free tools. */
export function ToolsStrip() {
  return (
    <section className="border-t border-line px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-site">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Free tools</p>
            <h2 className="mt-3 text-display-sm font-semibold tracking-[-0.035em]">Check your site right now.</h2>
          </div>
          <Link href="/tools" className="btn-secondary self-start md:self-auto">
            All tools
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {tools.map((t, i) => (
            <Reveal key={t.slug} delay={i * 0.06} className="h-full">
              <Link
                href={`/tools/${t.slug}`}
                className="group flex h-full flex-col gap-5 rounded-xl border border-line bg-ink-50 p-5 transition-colors hover:border-white/15"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-bone/80">
                  <ToolIcon name={t.icon} size={17} />
                </span>
                <span>
                  <span className="block text-md font-semibold">{t.title}</span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-grey">{t.short}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
