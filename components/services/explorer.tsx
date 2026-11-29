"use client";

import classNames from "classnames";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { pillars, type Pillar } from "../../lib/site";
import { ServiceIcon } from "../brand/service-icon";
import { Reveal } from "../motion/reveal";

/** The services index: filter by pillar, then a card per service. */
export function ServicesExplorer() {
  const [filter, setFilter] = useState<Pillar["id"] | "all">("all");
  const visible = filter === "all" ? pillars : pillars.filter((p) => p.id === filter);

  return (
    <div className="px-6 pb-24 md:px-10 md:pb-32">
      <div className="sticky top-[calc(var(--navigation-height)+1.2rem)] z-30 mx-auto mb-12 flex max-w-site">
        <div className="flex gap-1 overflow-x-auto rounded-lg border border-line bg-ink/90 p-1 backdrop-blur-xl">
          {[{ id: "all" as const, title: "All" }, ...pillars].map((p) => (
            <button
              key={p.id}
              onClick={() => setFilter(p.id)}
              aria-pressed={filter === p.id}
              className={classNames(
                "relative whitespace-nowrap rounded-md px-3.5 py-1.5 text-sm transition-colors",
                filter === p.id ? "text-bone" : "text-bone/60 hover:text-bone"
              )}
            >
              {filter === p.id && (
                <motion.span
                  layoutId="filter"
                  className="absolute inset-0 rounded-md bg-white/[0.08]"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
              <span className="relative">{p.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-site space-y-20">
        {visible.map((pillar) => (
          <section key={pillar.id} id={pillar.id} className="scroll-mt-40">
            <div className="mb-8 grid gap-4 md:grid-cols-[1fr_1.4fr] md:items-end">
              <div>
                <p className="flex items-center gap-2 text-sm text-grey">
                  <span className="h-2 w-2 rounded-sm" style={{ background: pillar.color }} aria-hidden />
                  {pillar.index}
                </p>
                <h2 className="mt-2 text-display-sm font-semibold tracking-[-0.035em]">{pillar.title}</h2>
              </div>
              <div>
                <p className="text-lg text-bone/85">{pillar.headline}</p>
                <p className="mt-2 text-md text-bone/55">{pillar.summary}</p>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {pillar.services.map((s, i) => (
                <Reveal as="li" key={s.href} delay={i * 0.03}>
                  <Link
                    href={s.href}
                    className="group flex h-full items-start gap-4 rounded-xl border border-line bg-ink-50 p-5 transition-colors hover:border-white/15 hover:bg-ink-100"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-grey transition-colors group-hover:text-bone">
                      <ServiceIcon name={s.icon} size={17} />
                    </span>
                    <span className="flex-1">
                      <span className="flex items-center justify-between gap-3 text-md font-medium">
                        {s.title}
                        <span aria-hidden className="text-grey transition-transform group-hover:translate-x-0.5 group-hover:text-bone">
                          →
                        </span>
                      </span>
                      <span className="mt-1 block text-sm text-grey">{s.desc}</span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
