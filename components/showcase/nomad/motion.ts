"use client";

// Less motion: the visitor's system setting, or the switch in NOMAD's footer (kept in localStorage). Either one
// turns film moves into cuts and stops autoplay. The switch marks <html data-reduce-motion>, which the CSS also
// reads to stop transitions and animations site-wide.

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const KEY = "nomad-reduce-motion";
const EVENT = "nomad:motion";

export const prefersLessMotion = () => typeof window !== "undefined" && (matchMedia(QUERY).matches || document.documentElement.hasAttribute("data-reduce-motion"));

const subscribe = (cb: () => void) => {
  const m = matchMedia(QUERY);
  m.addEventListener("change", cb);
  addEventListener(EVENT, cb);
  return () => {
    m.removeEventListener("change", cb);
    removeEventListener(EVENT, cb);
  };
};

/** true when either the system or the footer switch asks for less motion */
export const useLessMotion = () => useSyncExternalStore(subscribe, prefersLessMotion, () => false);
/** the footer switch alone */
export const useMotionSwitch = () => useSyncExternalStore(subscribe, () => document.documentElement.hasAttribute("data-reduce-motion"), () => false);

export function setLessMotion(on: boolean) {
  document.documentElement.toggleAttribute("data-reduce-motion", on);
  try {
    localStorage.setItem(KEY, on ? "1" : "0");
  } catch {
    /* private mode: the switch still works for this visit */
  }
  dispatchEvent(new Event(EVENT));
}

/** applies the stored switch on load */
export function restoreMotion() {
  try {
    if (localStorage.getItem(KEY) === "1") {
      document.documentElement.setAttribute("data-reduce-motion", "");
      dispatchEvent(new Event(EVENT));
    }
  } catch {
    /* nothing stored */
  }
}
