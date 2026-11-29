import Link from "next/link";
import { caseStudies } from "../../lib/site";
import { Reveal } from "../motion/reveal";

const featured = caseStudies.slice(0, 4);

/** Four case studies as plain cards: client, problem solved, three numbers. */
export function Work() {
  return (
    <section className="border-t border-line px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="mt-3 text-display-sm font-semibold tracking-[-0.035em]">Results, not just launches.</h2>
          </div>
          <Link href="/casestudies" className="btn-secondary self-start md:self-auto">
            All case studies
          </Link>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {featured.map((s, i) => (
            <Reveal key={s.client} delay={i * 0.05}>
              <article className="card flex h-full flex-col p-7 transition-colors hover:border-white/15 md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-sm font-semibold"
                      style={{ color: s.color }}
                    >
                      {s.client.charAt(0)}
                    </span>
                    <div>
                      <h3 className="text-md font-semibold">{s.client}</h3>
                      <p className="text-xs text-grey">{s.industry}</p>
                    </div>
                  </div>
                  <span className="rounded-md border border-line px-2 py-0.5 text-xs text-grey">{s.tag}</span>
                </div>
                <p className="mt-6 flex-1 text-sm leading-relaxed text-bone/65">{s.solution}</p>
                <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
                  {s.results.map((r) => (
                    <div key={r.label}>
                      <dd className="text-2xl font-semibold tracking-[-0.02em]">{r.metric}</dd>
                      <dt className="mt-1 text-xs leading-snug text-grey">{r.label}</dt>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
