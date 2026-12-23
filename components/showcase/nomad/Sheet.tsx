"use client";

// A panel over the page: the menu, search, the bag, quick view, filters, the size guide. It keeps the keyboard inside while
// it is open, closes on Escape or a tap outside, gives the focus back, and holds the page still behind it. What is inside
// (with its pictures) is only made the first time it opens, so a page never waits for a panel nobody asked for.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./ui";

export function Sheet({ open, close, label, kind, children, title }: { open: boolean; close: () => void; label: string; kind: "side" | "top" | "centre"; children: ReactNode; title?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const shut = useRef(close);
  const [made, setMade] = useState(open);
  if (open && !made) setMade(true);
  useEffect(() => {
    shut.current = close;
  });
  useEffect(() => {
    if (!open) return;
    const from = document.activeElement as HTMLElement | null;
    const el = box.current!;
    const all = () => [...el.querySelectorAll<HTMLElement>("a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex='0']")].filter((n) => n.offsetParent !== null || n === document.activeElement);
    const go = window.setTimeout(() => (el.querySelector<HTMLElement>("[data-autofocus]") ?? all()[0])?.focus({ preventScroll: true }), 40);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        shut.current();
      }
      if (e.key !== "Tab") return;
      const list = all();
      if (!list.length) return;
      const a = list[0];
      const z = list[list.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      } else if (!el.contains(document.activeElement)) {
        e.preventDefault();
        a.focus();
      }
    };
    const root = document.documentElement;
    const gap = innerWidth - root.clientWidth;
    root.style.setProperty("--nm-gap", `${gap}px`);
    root.classList.add("nm-held");
    addEventListener("keydown", key);
    return () => {
      clearTimeout(go);
      removeEventListener("keydown", key);
      root.classList.remove("nm-held");
      from?.focus?.({ preventScroll: true });
    };
  }, [open]);
  return (
    <div className={`nm-sheet nm-sheet-${kind}`} data-open={open ? "1" : undefined} inert={!open}>
      <div className="nm-scrim" onClick={close} aria-hidden="true" />
      <div className="nm-panel" role="dialog" aria-modal="true" aria-label={label} ref={box}>
        <div className="nm-panel-top">
          {title ?? <h2>{label}</h2>}
          <button type="button" className="nm-icon-btn" onClick={close} aria-label="Close">
            <Icon name="close" />
          </button>
        </div>
        {made && children}
      </div>
    </div>
  );
}
