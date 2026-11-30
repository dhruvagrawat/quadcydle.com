import { Search, PenTool, Rocket, RefreshCw } from "lucide-react";
import { process } from "../../lib/site";

const ICONS = [Search, PenTool, Rocket, RefreshCw];
import { Reveal } from "../motion/reveal";

/** How an engagement runs: four numbered steps in a row. */
export function Cycle() {
  return (
    <section className="border-t border-line px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-site">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow">How we work</p>
            <h2 className="mt-3 text-display-sm font-semibold tracking-[-0.035em]">A simple, predictable process.</h2>
          </div>
          <p className="max-w-[48rem] text-lg text-bone/60 md:justify-self-end">
            No surprises: you see the plan, the design and the progress before anything is billed or shipped.
          </p>
        </div>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.05} className="bg-ink p-7">
              <div className="flex items-center gap-3">
                {(() => {
                  const Icon = ICONS[i % ICONS.length];
                  return (
                    <span className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-b from-ink-200 to-ink-50 text-bone shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                      <Icon size={18} strokeWidth={1.6} />
                    </span>
                  );
                })()}
                <span className="font-mono text-xs text-grey">Step {i + 1}</span>
                {i < process.length - 1 && (
                  <span aria-hidden className="ml-auto hidden h-px flex-1 bg-gradient-to-r from-white/20 to-transparent lg:block" />
                )}
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.01em]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-bone/60">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
