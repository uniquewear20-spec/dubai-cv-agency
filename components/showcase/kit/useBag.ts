"use client";

// Shared by the concept shops: a bag kept in the browser. Lines carry their own unit price, so a
// product with options (a ring built from parts, a frame with lenses) can price itself. Nothing is
// ever sent anywhere: checkout on every concept shop stops at a notice.

import { usePersist } from "./hooks";

export type BagLine = { key: string; id: string; name: string; note?: string; img: string; unit: number; qty: number };

export function useBag(storageKey: string, maxQty = 5) {
  const [lines, setLines] = usePersist<BagLine[]>(storageKey, []);
  const add = (l: Omit<BagLine, "qty">, qty = 1) =>
    setLines((ls) => (ls.some((x) => x.key === l.key) ? ls.map((x) => (x.key === l.key ? { ...x, qty: Math.min(maxQty, x.qty + qty) } : x)) : [...ls, { ...l, qty: Math.min(maxQty, qty) }]));
  const setQty = (key: string, qty: number) => setLines((ls) => ls.map((x) => (x.key === key ? { ...x, qty: Math.max(1, Math.min(maxQty, qty)) } : x)));
  const remove = (key: string) => setLines((ls) => ls.filter((x) => x.key !== key));
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const subtotal = lines.reduce((a, l) => a + l.unit * l.qty, 0);
  return { lines, add, setQty, remove, count, subtotal };
}
