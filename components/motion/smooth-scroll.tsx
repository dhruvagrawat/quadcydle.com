"use client";

/**
 * Native scrolling only. The earlier inertia scroller (Lenis) made pages feel
 * sluggish and fought trackpads, so it was removed. `useLenis` stays as a
 * no-op so existing callers fall back to window.scrollTo.
 */
type ScrollApi = {
  scrollTo: (target: number | HTMLElement, opts?: { offset?: number; duration?: number; immediate?: boolean }) => void;
  stop: () => void;
  start: () => void;
};

export const useLenis = (): ScrollApi | null => null;

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
