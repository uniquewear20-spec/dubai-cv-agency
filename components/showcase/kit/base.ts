"use client";

// A concept site's sections live on its home page. From any of its other pages, a link such as "#visit"
// has to lead back there first: useBase gives the part to put in front ("" on the home page itself).

import { usePathname } from "next/navigation";

export function useBase(slug: string) {
  const home = `/showcase/${slug}/`;
  const path = usePathname() ?? home;
  return path === home || `${path}/` === home ? "" : home;
}
