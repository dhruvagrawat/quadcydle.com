import Link from "next/link";
import { nav, pillars, site } from "../lib/site";
import { LogoLattice } from "./art/brand-art";
import { Logo } from "./brand/logo";
import { SocialIcon } from "./brand/social-icon";

/** Only show social profiles that have a real URL set in lib/site.ts. */
const socials = site.socials.filter((s) => s.href.startsWith("http"));

export const Footer = () => {
  return (
    <footer className="border-t border-line bg-ink">
      {/* CTA */}
      <div className="px-6 py-24 md:px-10 md:py-32">
        <div className="relative mx-auto max-w-site overflow-hidden rounded-2xl border border-line bg-ink-50 px-6 py-16 text-center md:py-20">
          <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(139,156,247,0.12),transparent_70%)]"
          />
          <LogoLattice className="pointer-events-none absolute -left-16 -top-10 w-[34rem] opacity-40 [mask-image:radial-gradient(circle_at_30%_30%,black,transparent_70%)]" />
          <LogoLattice className="pointer-events-none absolute -bottom-16 -right-16 w-[34rem] opacity-40 [mask-image:radial-gradient(circle_at_70%_70%,black,transparent_70%)]" />
          <h2 className="relative text-display-sm font-semibold tracking-[-0.035em]">Got a project in mind?</h2>
          <p className="relative mx-auto mt-4 max-w-[52rem] text-lg text-bone/60">
            Tell us what you need. You&apos;ll get a written quote within {site.quoteTime} — no calls required.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact" className="btn-primary">
              Start a project
            </Link>
            <a href={`mailto:${site.email}`} className="btn-secondary">
              {site.email}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-site px-6 md:px-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-t border-line py-16 md:grid-cols-[1.4fr_repeat(5,1fr)]">
          <div className="col-span-2 md:col-span-1">
            <Logo className="text-bone" />
            <p className="mt-4 max-w-[26rem] text-sm text-grey">{site.tagline}</p>
            {socials.length > 0 && (
              <ul className="mt-6 flex items-center gap-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      aria-label={s.label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-grey transition-colors hover:border-white/20 hover:text-bone"
                    >
                      <SocialIcon name={s.icon} className="h-[1.5rem] w-[1.5rem]" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {pillars.map((p) => (
            <div key={p.id}>
              <p className="mb-4 text-sm font-medium text-bone">{p.title}</p>
              <ul className="space-y-2.5 text-sm">
                {p.services.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="text-grey transition-colors hover:text-bone">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="mb-4 text-sm font-medium text-bone">Company</p>
            <ul className="space-y-2.5 text-sm">
              {[...nav, { title: "Contact", href: "/contact" }, { title: "Support", href: "/support" }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-grey transition-colors hover:text-bone">
                    {l.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-8 text-xs text-grey md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <a href={`mailto:${site.email}`} className="hover:text-bone">
            {site.email}
          </a>
        </div>
      </div>
    </footer>
  );
};
