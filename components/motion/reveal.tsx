"use client";

import { motion, type Variants } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1] as const;

const up: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE, delay: Math.min(delay, 0.3) },
  }),
};

/** A short, subtle fade-up the first time the block scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "p";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={up}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
    >
      {children}
    </Tag>
  );
}

/**
 * A heading with a single quiet fade. `*word*` marks are stripped and the word
 * is shown in a muted tone instead; `\n` becomes a line break on wide screens.
 */
export function SplitReveal({
  text,
  className,
  delay = 0,
  as = "h2",
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  play?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}) {
  const Tag = motion[as];
  const lines = text.split("\n");
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE, delay: Math.min(delay, 0.2) }}
    >
      {lines.map((line, li) => (
        <span key={li}>
          {line.split(/(\*[^*]+\*)/g).map((part, pi) =>
            part.startsWith("*") && part.endsWith("*") ? (
              <span key={pi} className="text-grey">
                {part.slice(1, -1)}
              </span>
            ) : (
              part
            )
          )}
          {li < lines.length - 1 ? (
            <>
              {" "}
              <br className="hidden md:block" />
            </>
          ) : null}
        </span>
      ))}
    </Tag>
  );
}
