"use client";

import { useSyncExternalStore } from "react";

// A choice made on one page carried to another in the address, for example /thahab/?tent=family#sky. The address can
// change just after the page has drawn, so it is read again a moment later.
const sub = (cb: () => void) => {
  const t = [0, 150, 700].map((ms) => setTimeout(cb, ms));
  addEventListener("popstate", cb);
  return () => {
    t.forEach(clearTimeout);
    removeEventListener("popstate", cb);
  };
};
export const useQuery = (key: string) =>
  useSyncExternalStore(sub, () => new URLSearchParams(location.search).get(key) ?? "", () => "");
