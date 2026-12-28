import { ViewTransition } from "react";

/** Wraps a page's content so it eases in and out when visitors move around the site. */
export default function Page({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
