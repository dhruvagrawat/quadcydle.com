"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { pillars, site } from "../../lib/site";
import { HeroWidgets, LogoTile } from "../art/brand-art";
import { ServiceIcon } from "../brand/service-icon";
import { EASE } from "../motion/reveal";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: EASE, delay },
});

/** A quiet "product shot": the four pillars as columns of a live board. */
function PillarBoard() {
  return (
    <div className="relative mx-auto mt-16 hidden max-w-site sm:block md:mt-24">
      {/* soft light from above the frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-3/4 -translate-x-1/2 rounded-full bg-white/[0.06] blur-3xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-line bg-ink-50 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_30px_80px_-20px_rgba(0,0,0,0.8)]">
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <div className="flex items-center gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          </div>
          <span className="font-mono text-xs text-grey">quadcydle / your-project</span>
          <span className="flex items-center gap-2 text-xs text-grey">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" /> All systems normal
          </span>
        </div>

        <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <div
              key={p.id}
              className="bg-ink-50 p-5"
            >
              <div className="flex items-center justify-between">
                <Link href={`/services#${p.id}`} className="flex items-center gap-2 text-sm font-medium hover:text-white">
                  <span className="h-2 w-2 rounded-sm" style={{ background: p.color }} aria-hidden />
                  {p.title}
                </Link>
                <span className="font-mono text-xs text-grey">0{i + 1}</span>
              </div>
              <ul className="mt-4 space-y-1.5">
                {p.services.slice(0, 4).map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className="flex items-center gap-2.5 rounded-md border border-transparent px-2 py-2 text-sm text-bone/70 transition-colors hover:border-line hover:bg-white/[0.03] hover:text-bone"
                    >
                      <ServiceIcon name={s.icon} size={15} className="shrink-0 text-grey" />
                      <span className="truncate">{s.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              {p.services.length > 4 && (
                <Link href={`/services#${p.id}`} className="mt-2 block px-2 text-xs text-grey hover:text-bone">
                  +{p.services.length - 4} more
                </Link>
              )}
            </div>
          ))}
        </div>
        <div className="border-t border-line">
          <HeroWidgets />
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-[calc(var(--navigation-height)+6rem)] md:px-10 md:pb-28 md:pt-[calc(var(--navigation-height)+10rem)]">
      {/* light from above */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[60rem] w-[120rem] -translate-x-1/2 [background:radial-gradient(ellipse_50%_50%_at_50%_0%,rgba(139,156,247,0.16),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-px w-[60rem] max-w-full -translate-x-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />
      {/* faint grid, fading out */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black,transparent)]"
      />

      <div className="relative mx-auto max-w-[88rem] text-center">
        <motion.div {...fade(0)} className="mb-8">
          <LogoTile />
        </motion.div>
        {site.availability && (
          <motion.div {...fade(0)}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] py-1.5 pl-3 pr-4 text-sm text-bone/80 transition-colors hover:border-white/20 hover:text-bone"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden />
              {site.availability}
              <span className="text-grey" aria-hidden>
                →
              </span>
            </Link>
          </motion.div>
        )}

        <motion.h1
          {...fade(0.05)}
          className="text-gradient mt-8 text-display-xl font-semibold tracking-[-0.03em]"
        >
          One team to build, host, run and grow your website.
        </motion.h1>

        <motion.p {...fade(0.12)} className="mx-auto mt-6 max-w-[60rem] text-lg text-bone/60 md:text-xl">
          Quadcydle designs and builds websites, stores and apps — then hosts, maintains and markets them, so you
          never juggle four agencies again.
        </motion.p>

        <motion.div {...fade(0.18)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link href="/contact" className="btn-primary">
            Start a project
          </Link>
          <Link href="/pricing" className="btn-secondary">
            See pricing
          </Link>
        </motion.div>

        <motion.p {...fade(0.24)} className="mt-6 text-sm text-grey">
          Written quote within {site.quoteTime}. Replies within {site.replyTime}.
        </motion.p>
      </div>

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}>
        <PillarBoard />
      </motion.div>
    </section>
  );
}
