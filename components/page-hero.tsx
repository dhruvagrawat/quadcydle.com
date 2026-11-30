import { LogoLattice } from "./art/brand-art";
import { SplitReveal } from "./motion/reveal";

/**
 * The opening block for inner pages. `*word*` in the title is shown in a muted
 * tone; use \n for a line break on wide screens.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-[calc(var(--navigation-height)+6rem)] md:px-10 md:pb-20 md:pt-[calc(var(--navigation-height)+9rem)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_30%_0%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-[50rem] w-[70rem] [background:radial-gradient(ellipse_50%_50%_at_70%_30%,rgba(139,156,247,0.10),transparent_70%)]"
      />
      <LogoLattice className="pointer-events-none absolute right-[max(2.4rem,calc((100vw-120rem)/2))] top-[calc(var(--navigation-height)+4rem)] hidden w-[30rem] opacity-70 [mask-image:linear-gradient(180deg,black_40%,transparent)] lg:block xl:w-[36rem]" />
      <div className="relative mx-auto max-w-site">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <SplitReveal as="h1" text={title} className="max-w-[90rem] text-display font-semibold tracking-[-0.03em]" />
        {(intro || children) && (
          <div className="mt-8 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            {intro && <p className="max-w-[60rem] text-lg text-bone/60 md:text-xl">{intro}</p>}
            {children && <div className="md:justify-self-end">{children}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
