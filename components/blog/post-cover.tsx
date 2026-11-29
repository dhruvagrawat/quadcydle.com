import type { BlogPost } from "../../types/blog";
import { categoryColor } from "../../lib/blog/covers";

/**
 * Generated cover for a journal post: a quiet dark panel with a dot grid, the
 * category and reading time. Colour is used only for the small category mark.
 */
export function PostCover({ post, size = "md", className = "" }: { post: BlogPost; size?: "sm" | "md" | "lg"; className?: string }) {
  const color = categoryColor(post.category);
  const label = size === "sm" ? "text-2xl" : size === "lg" ? "text-5xl md:text-6xl" : "text-4xl";
  return (
    <div aria-hidden className={`relative h-full w-full overflow-hidden bg-ink-100 ${className}`}>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          maskImage: "linear-gradient(160deg, black 10%, transparent 70%)",
        }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <span className="absolute right-[6%] top-[8%] text-xs text-grey">{post.readTime}</span>
      <span className={`absolute bottom-[8%] left-[6%] right-[6%] flex items-center gap-3 font-semibold tracking-[-0.02em] text-bone ${label}`}>
        <span className="h-[0.35em] w-[0.35em] shrink-0 rounded-sm" style={{ background: color }} />
        {post.category}
      </span>
    </div>
  );
}
