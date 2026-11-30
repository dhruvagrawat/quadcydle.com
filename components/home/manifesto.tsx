import { allServices, manifesto, pillars, site } from "../../lib/site";
import { LogoLattice } from "../art/brand-art";
import { Reveal } from "../motion/reveal";

/** Why we exist, plus four plain facts. */
export function Manifesto() {
  const stats = [
    { value: String(pillars.length), label: "pillars, one team" },
    { value: String(allServices.length), label: "services under one roof" },
    { value: site.quoteTime.replace(" hours", "h"), label: "to a written quote" },
    { value: "1", label: "person to call, always" },
  ];

  return (
    <section className="border-t border-line px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-site gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="eyebrow">Why we exist</p>
          <div className="relative mt-10 hidden max-w-[32rem] md:block">
            <div aria-hidden className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(139,156,247,0.14),transparent_65%)]" />
            <LogoLattice className="relative w-full" />
          </div>
        </div>
        <div>
          <Reveal>
            <p className="text-2xl font-medium leading-snug tracking-[-0.02em] text-bone/90 md:text-4xl md:leading-[1.25]">
              {manifesto}
            </p>
          </Reveal>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-ink p-6">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-4xl font-semibold tracking-[-0.03em]">{s.value}</dd>
                <dd className="mt-1 text-sm text-grey">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
