import Link from "next/link";
import { pillars } from "../../lib/site";
import { PillarScene } from "../art/scenes";
import { ServiceIcon } from "../brand/service-icon";
import { Reveal } from "../motion/reveal";

/** The four pillars as a plain 2×2 grid: headline, summary and every service. */
export function Pillars() {
  return (
    <section aria-labelledby="pillars-title" className="border-t border-line px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-site">
        <div className="max-w-[64rem]">
          <p className="eyebrow">What we do</p>
          <h2 id="pillars-title" className="mt-3 text-display-sm font-semibold tracking-[-0.035em]">
            Four pillars. One team.
          </h2>
          <p className="mt-5 text-lg text-bone/60">
            Every service sits in one of four pillars. Pick the one you need, or hand us the whole loop — each pillar
            feeds the next.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05} className="flex flex-col bg-ink p-7 md:p-10">
              <article id={p.id} className="flex h-full flex-col">
                <div className="relative -mx-2 -mt-2 mb-8 overflow-hidden rounded-xl border border-line bg-ink-50 md:-mx-4 md:-mt-4">
                  <div
                    aria-hidden
                    className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:16px_16px]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-px"
                    style={{ background: `linear-gradient(90deg, transparent, ${p.color}80, transparent)` }}
                  />
                  <PillarScene id={p.id} accent={p.color} className="relative block h-auto w-full" />
                </div>
                <div className="flex items-center gap-3 text-sm text-grey">
                  <span className="h-2 w-2 rounded-sm" style={{ background: p.color }} aria-hidden />
                  <span className="font-medium text-bone">{p.title}</span>
                  <span className="font-mono text-xs">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.02em] md:text-3xl">{p.headline}</h3>
                <p className="mt-3 text-md text-bone/60">{p.summary}</p>

                <ul className="mt-8 grid flex-1 content-start gap-x-6 sm:grid-cols-2">
                  {p.services.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        className="group flex items-center gap-3 border-b border-line py-3 text-sm text-bone/75 transition-colors hover:text-bone"
                      >
                        <ServiceIcon name={s.icon} size={16} className="shrink-0 text-grey transition-colors group-hover:text-bone" />
                        <span className="flex-1">{s.title}</span>
                        <span aria-hidden className="text-grey opacity-0 transition-opacity group-hover:opacity-100">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link href={`/services#${p.id}`} className="mt-8 inline-flex items-center gap-2 self-start text-sm font-medium text-bone hover:text-white">
                  All {p.title.toLowerCase()} services <span aria-hidden>→</span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
