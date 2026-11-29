/** A plain paragraph (the word-by-word scroll highlight was removed). */
export function ScrollText({ text, className }: { text: string; className?: string }) {
  return <p className={className}>{text}</p>;
}
