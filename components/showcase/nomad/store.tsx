"use client";

// What NOMAD remembers for a visitor, shared by every page under /showcase/nomad through the layout: the bag, saved
// pieces and demo orders (kept in this browser only), and which panel is open.

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { usePersist } from "../kit/hooks";
import { FREE_SHIPPING, bySlug } from "@/lib/showcase/nomad/pieces";

export type Line = { key: string; slug: string; size: string; qty: number };
export type Order = { id: string; at: string; lines: (Line & { name: string; price: number; colourName?: string })[]; delivery: string; deliveryPrice: number; total: number; name: string; city: string };
export type Panel = "bag" | "search" | "menu" | null;

type Ctx = {
  lines: Line[];
  add: (slug: string, size: string, qty?: number) => void;
  addMany: (items: { slug: string; size: string }[]) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  toFree: number;
  saved: string[];
  toggleSaved: (slug: string) => void;
  panel: Panel;
  setPanel: (p: Panel) => void;
  quick: string | null;
  setQuick: (slug: string | null) => void;
  /** the uniform whose pieces are open to be bought together (its place in LOOKS) */
  look: number | null;
  setLook: (i: number | null) => void;
  /** the line that was just added, for a moment */
  fresh: string | null;
  orders: Order[];
  saveOrder: (o: Order) => void;
};

const NomadCtx = createContext<Ctx | null>(null);
export const MAX = 5;

export function NomadProvider({ children }: { children: ReactNode }) {
  const [stored, setLines] = usePersist<Line[]>("nomad-bag", []);
  const [wish, setWish] = usePersist<string[]>("nomad-wish", []);
  const [orders, setOrders] = usePersist<Order[]>("nomad-orders", []);
  const [panel, setPanel] = useState<Panel>(null);
  const [quick, setQuick] = useState<string | null>(null);
  const [look, setLook] = useState<number | null>(null);
  const [fresh, setFresh] = useState<string | null>(null);

  // pieces that have left the range since a visitor's last visit are let go quietly
  const lines = useMemo(() => stored.filter((l) => bySlug(l.slug)?.sizes.includes(l.size)), [stored]);
  const saved = useMemo(() => wish.filter((s) => bySlug(s)), [wish]);

  const addMany = useCallback(
    (items: { slug: string; size: string; qty?: number }[]) => {
      if (!items.length) return;
      setLines((ls) => {
        const next = ls.filter((l) => bySlug(l.slug));
        for (const it of items) {
          const key = `${it.slug}|${it.size}`;
          const i = next.findIndex((l) => l.key === key);
          const q = it.qty ?? 1;
          if (i >= 0) next[i] = { ...next[i], qty: Math.min(MAX, next[i].qty + q) };
          else next.push({ key, slug: it.slug, size: it.size, qty: Math.min(MAX, q) });
        }
        return next;
      });
      const key = `${items[items.length - 1].slug}|${items[items.length - 1].size}`;
      setFresh(key);
      setPanel("bag");
      window.setTimeout(() => setFresh((f) => (f === key ? null : f)), 1800);
    },
    [setLines],
  );

  const value = useMemo<Ctx>(() => {
    const subtotal = lines.reduce((a, l) => a + (bySlug(l.slug)?.price ?? 0) * l.qty, 0);
    return {
      lines,
      add: (slug, size, qty = 1) => addMany([{ slug, size, qty }]),
      addMany,
      setQty: (key, qty) => setLines((ls) => ls.map((l) => (l.key === key ? { ...l, qty: Math.max(1, Math.min(MAX, qty)) } : l))),
      remove: (key) => setLines((ls) => ls.filter((l) => l.key !== key)),
      clear: () => setLines([]),
      count: lines.reduce((a, l) => a + l.qty, 0),
      subtotal,
      toFree: Math.max(0, FREE_SHIPPING - subtotal),
      saved,
      toggleSaved: (slug) => setWish((w) => (w.includes(slug) ? w.filter((x) => x !== slug) : [...w, slug])),
      panel,
      setPanel,
      quick,
      setQuick,
      look,
      setLook,
      fresh,
      orders,
      saveOrder: (o) => setOrders((os) => [o, ...os].slice(0, 10)),
    };
  }, [lines, saved, orders, panel, quick, look, fresh, addMany, setLines, setWish, setOrders]);

  return <NomadCtx.Provider value={value}>{children}</NomadCtx.Provider>;
}

export function useNomad() {
  const c = useContext(NomadCtx);
  if (!c) throw new Error("useNomad outside NomadProvider");
  return c;
}
