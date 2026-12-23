import { Suspense, ViewTransition } from "react";
import type { ReactNode } from "react";

interface SuspenseRevealProps {
  fallback: ReactNode;
  children: ReactNode;
}

/**
 * Suspense boundary that hands off from skeleton to content with a view
 * transition: the skeleton fades out fast, then the content rises in from a
 * soft blur. Animations live in `globals.css` (`.skeleton-exit`,
 * `.content-enter`). `default="none"` keeps both out of unrelated transitions.
 */
export function SuspenseReveal({ fallback, children }: SuspenseRevealProps) {
  return (
    <Suspense
      fallback={
        <ViewTransition exit="skeleton-exit" default="none">
          {fallback}
        </ViewTransition>
      }
    >
      <ViewTransition enter="content-enter" default="none">
        {children}
      </ViewTransition>
    </Suspense>
  );
}
