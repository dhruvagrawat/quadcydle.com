import { Check, X } from "lucide-react";
import { HubDiagram, TangledDiagram } from "../art/brand-art";
import { Reveal } from "../motion/reveal";

const without = [
  "A web designer who disappears after launch",
  "A hosting company with a ticket queue and no context",
  "An IT person who doesn't touch the website",
  "A marketing freelancer who can't change the code",
];

const withUs = [
  "One team that designed, built and knows your site",
  "Hosting, backups and monitoring run by the same people",
  "Email, workspace and day-to-day fixes handled",
  "SEO and growth work that can ship code the same day",
];

/** "Four vendors vs. one team", side by side. */
export function Compare() {
  return (
    <section className="border-t border-line px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-site">
        <p className="eyebrow">The difference</p>
        <h2 className="mt-3 max-w-[60rem] text-display-sm font-semibold tracking-[-0.035em]">
          Stop managing four agencies.
        </h2>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          <Reveal className="card p-7 md:p-8">
            <div className="-mx-2 -mt-2 mb-6 rounded-xl border border-line bg-ink p-4">
              <TangledDiagram className="h-auto w-full" />
            </div>
            <p className="text-sm font-medium text-grey">The usual way</p>
            <ul className="mt-6 space-y-4">
              {without.map((t) => (
                <li key={t} className="flex gap-3 text-md text-bone/55">
                  <X size={18} className="mt-0.5 shrink-0 text-grey" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-line pt-6 text-sm text-grey">4 invoices · 4 logins · 4 people to chase</p>
          </Reveal>

          <Reveal delay={0.05} className="card relative overflow-hidden border-white/15 bg-ink-100 p-7 md:p-8">
            <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <div className="-mx-2 -mt-2 mb-6 rounded-xl border border-line bg-ink p-4">
              <HubDiagram className="h-auto w-full" />
            </div>
            <p className="text-sm font-medium text-bone">With Quadcydle</p>
            <ul className="mt-6 space-y-4">
              {withUs.map((t) => (
                <li key={t} className="flex gap-3 text-md text-bone/90">
                  <Check size={18} className="mt-0.5 shrink-0 text-lime" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-line pt-6 text-sm text-grey">1 plan · 1 invoice · 1 person accountable</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
