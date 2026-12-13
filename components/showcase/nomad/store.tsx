"use client";

// NOMAD's shop state, shared by every page under /showcase/nomad through the layout: the bag, the
// wishlist and the last demo order, kept in this browser's localStorage, plus which overlay is open.

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { usePersist } from "../kit/hooks";
import { FREE_SHIPPING, bySlug } from "@/lib/showcase/nomad";

export type Line = { key: string; slug: string; colour: string; size: string; qty: number; /** e.g. a monogram: "Initials ABC, honey thread" */ note?: string };
export type Order = { id: string; at: string; lines: (Line & { name: string; price: number; colourName: string })[]; delivery: string; deliveryPrice: number; total: number; name: string; city: string };
type Overlay = "bag" | "search" | "menu" | null;

type Ctx = {
  lines: Line[];
  add: (slug: string, colour: string, size: string, qty?: number, note?: string) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  toFree: number;
  wish: string[];
  toggleWish: (slug: string) => void;
  overlay: Overlay;
  setOverlay: (o: Overlay) => void;
  quick: string | null;
  setQuick: (slug: string | null) => void;
  flash: string | null;
  orders: Order[];
  saveOrder: (o: Order) => void;
};

const NomadCtx = createContext<Ctx | null>(null);
const MAX = 5;

export function NomadProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = usePersist<Line[]>("nomad-bag", []);
  const [wish, setWish] = usePersist<string[]>("nomad-wish", []);
  const [orders, setOrders] = usePersist<Order[]>("nomad-orders", []);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [quick, setQuick] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);

  const value = useMemo<Ctx>(() => {
    const subtotal = lines.reduce((a, l) => a + (bySlug(l.slug)?.price ?? 0) * l.qty, 0);
    return {
      lines,
      add: (slug, colour, size, qty = 1, note) => {
        const key = `${slug}|${colour}|${size}${note ? `|${note}` : ""}`;
        setLines((ls) => (ls.some((l) => l.key === key) ? ls.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX, l.qty + qty) } : l)) : [...ls, { key, slug, colour, size, qty: Math.min(MAX, qty), ...(note ? { note } : {}) }]));
        setFlash(key);
        setOverlay("bag");
        window.setTimeout(() => setFlash((f) => (f === key ? null : f)), 1800);
      },
      setQty: (key, qty) => setLines((ls) => ls.map((l) => (l.key === key ? { ...l, qty: Math.max(1, Math.min(MAX, qty)) } : l))),
      remove: (key) => setLines((ls) => ls.filter((l) => l.key !== key)),
      clear: () => setLines([]),
      count: lines.reduce((a, l) => a + l.qty, 0),
      subtotal,
      toFree: Math.max(0, FREE_SHIPPING - subtotal),
      wish,
      toggleWish: (slug) => setWish((w) => (w.includes(slug) ? w.filter((x) => x !== slug) : [...w, slug])),
      overlay,
      setOverlay,
      quick,
      setQuick,
      flash,
      orders,
      saveOrder: (o) => setOrders((os) => [o, ...os].slice(0, 10)),
    };
  }, [lines, wish, orders, overlay, quick, flash, setLines, setWish, setOrders]);

  return <NomadCtx.Provider value={value}>{children}</NomadCtx.Provider>;
}

export function useNomad() {
  const c = useContext(NomadCtx);
  if (!c) throw new Error("useNomad outside NomadProvider");
  return c;
}
