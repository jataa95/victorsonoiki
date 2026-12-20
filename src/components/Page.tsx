import { ViewTransition, type ReactNode } from "react";

/** Wraps a route so forward and back navigations turn like pages of a book. */
export function Page({ children }: { children: ReactNode }) {
  const turn = { "nav-forward": "turn-forward", "nav-back": "turn-back", default: "none" };
  return (
    <ViewTransition enter={turn} exit={turn} default="none">
      <main>{children}</main>
    </ViewTransition>
  );
}
