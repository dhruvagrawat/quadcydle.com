"use client";

import classNames from "classnames";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, pillars, site } from "../lib/site";
import { Logo } from "./brand/logo";
import { ServiceIcon } from "./brand/service-icon";

/** Plain label (the old hover "roll" effect was removed). Kept so existing imports work. */
export function RollText({ children }: { children: string }) {
  return <>{children}</>;
}

export const Header = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("overflow-hidden", menuOpen);
  }, [menuOpen]);

  useEffect(() => {
    if (!megaOpen && !menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen, menuOpen]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeMega = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 120);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* The blur lives on its own layer: a backdrop-filter on <header> itself would
          trap the fixed mobile menu inside the bar and make the panels see-through. */}
      <div
        aria-hidden
        className={classNames(
          "absolute inset-x-0 top-0 h-navigation-height border-b transition-colors duration-200",
          megaOpen || menuOpen
            ? "border-line bg-ink"
            : scrolled
              ? "border-line bg-ink/75 backdrop-blur-xl"
              : "border-transparent"
        )}
      />
      <div className="relative mx-auto flex h-navigation-height max-w-site items-center justify-between gap-6 px-6 md:px-10">
        <Link href="/" className="text-bone" aria-label={`${site.name} home`}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            const isServices = item.href === "/services";
            return (
              <div
                key={item.href}
                onMouseEnter={isServices ? openMega : undefined}
                onMouseLeave={isServices ? closeMega : undefined}
              >
                <Link
                  href={item.href}
                  className={classNames(
                    "flex items-center gap-1 rounded-md px-3 py-2 text-sm transition-colors",
                    active ? "text-bone" : "text-bone/60 hover:text-bone"
                  )}
                  aria-expanded={isServices ? megaOpen : undefined}
                  onFocus={isServices ? openMega : undefined}
                >
                  {item.title}
                  {isServices && (
                    <svg
                      aria-hidden
                      viewBox="0 0 12 12"
                      className={classNames("h-3 w-3 opacity-60 transition-transform", megaOpen && "rotate-180")}
                    >
                      <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                  )}
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact" className="btn-primary hidden h-9 px-4 md:inline-flex">
            Start a project
          </Link>
          <button
            className="flex h-9 items-center gap-2 rounded-lg border border-line px-3 text-sm lg:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span className="relative block h-2.5 w-4" aria-hidden>
              <span
                className={classNames(
                  "absolute left-0 h-px w-full bg-bone transition-all duration-200",
                  menuOpen ? "top-1/2 rotate-45" : "top-0"
                )}
              />
              <span
                className={classNames(
                  "absolute left-0 h-px w-full bg-bone transition-all duration-200",
                  menuOpen ? "top-1/2 -rotate-45" : "top-full"
                )}
              />
            </span>
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Services dropdown */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            onMouseEnter={openMega}
            onMouseLeave={closeMega}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-x-0 top-navigation-height hidden border-b border-line bg-ink shadow-[0_24px_48px_-12px_rgba(0,0,0,0.7)] lg:block"
          >
            <div className="mx-auto grid max-w-site grid-cols-4 gap-8 px-10 py-8">
              {pillars.map((p) => (
                <div key={p.id}>
                  <Link
                    href={`/services#${p.id}`}
                    className="mb-3 flex items-center gap-2 px-2 text-xs font-medium uppercase tracking-wider text-grey hover:text-bone"
                  >
                    <span className="h-1.5 w-1.5 rounded-sm" style={{ background: p.color }} aria-hidden />
                    {p.title}
                  </Link>
                  <ul>
                    {p.services.map((s) => (
                      <li key={s.href}>
                        <Link
                          href={s.href}
                          className="group flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-white/[0.04]"
                        >
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line text-grey group-hover:text-bone">
                            <ServiceIcon name={s.icon} size={14} />
                          </span>
                          <span>
                            <span className="block text-sm text-bone">{s.title}</span>
                            <span className="block text-xs text-grey">{s.desc}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-navigation-height flex flex-col overflow-y-auto border-t border-line bg-ink px-6 pb-8 pt-4 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <nav aria-label="Mobile">
              <ul>
                {[...nav, { title: "Contact", href: "/contact" }].map((item) => (
                  <li key={item.href} className="border-b border-line">
                    <Link href={item.href} className="flex items-center justify-between py-4 text-xl font-medium">
                      {item.title}
                      <span className="text-grey" aria-hidden>
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {pillars.map((p) => (
                <Link
                  key={p.id}
                  href={`/services#${p.id}`}
                  className="flex items-center gap-2 rounded-lg border border-line px-4 py-3 text-sm text-bone/80"
                >
                  <span className="h-1.5 w-1.5 rounded-sm" style={{ background: p.color }} aria-hidden />
                  {p.title}
                </Link>
              ))}
            </div>

            <div className="mt-auto pt-10">
              <Link href="/contact" className="btn-primary w-full">
                Start a project
              </Link>
              <a href={`mailto:${site.email}`} className="mt-4 block text-center text-sm text-grey">
                {site.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
