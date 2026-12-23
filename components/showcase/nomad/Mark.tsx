"use client";

// The mark, made five ways. Close-ups of the real cloths with the official camel in them, and a lamp that follows the hand.
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CLOTHS, pic } from "@/lib/showcase/nomad/photos";
import { createLamp, type Lamp } from "./mark-gl";
import { BASE, Pic, isCalm, isThrifty, useStage } from "./ui";

export const WAYS = [
  { id: "cloth-fleece", name: "Stitched", on: "fleece, jersey, wool", text: "Ivory thread, laid across every shape so the camel stands a hair’s breadth above the cloth. The letters are run in one line and never touch.", slug: "ridge-hoodie", piece: "Ridge Hoodie", gloss: 0.1 },
  { id: "cloth-twill", name: "Stitched dark", on: "sand and bone cloth", text: "On pale cloth the same thread turns espresso. Nothing on a sand piece is black but its buttons.", slug: "wahiba-overshirt", piece: "Wahiba Overshirt", gloss: 0.07 },
  { id: "cloth-shell", name: "Transferred", on: "shells and coated nylon", text: "A needle would let water in, so on shells the mark is a thin matte film, pressed on with heat and bending with the cloth.", slug: "sirocco-shell", piece: "Sirocco Shell", gloss: 0.42 },
  { id: "cloth-leather", name: "Pressed", on: "leather", text: "A warm die and brass foil. The grain shows through the metal, and the mark wears in with the bag.", slug: "atlas-weekender", piece: "Atlas Weekender", gloss: 0.6 },
  { id: "cloth-knit", name: "Woven", on: "scarf and beanies", text: "Open knit cannot hold a stitch this small, so the mark is woven into a black label and the label is sewn on.", slug: "shamal-scarf", piece: "Shamal Scarf", gloss: 0.08 },
] as const;

export default function Mark({ page = false }: { page?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const lamp = useRef<Lamp | null>(null);
  const hand = useRef({ x: 0.3, y: 0.32, tx: 0.3, ty: 0.32, idle: 0 });
  const [at, setAt] = useState(0);
  const [live, setLive] = useState(false);
  const [near, setNear] = useState(false);
  const asked = useRef("");

  useEffect(() => {
    const el = box.current;
    if (!el || isCalm()) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setNear(true), io.disconnect()), { rootMargin: "60% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!near) return;
    const l = createLamp(canvas.current!);
    lamp.current = l;
    return () => {
      l?.free();
      lamp.current = null;
    };
  }, [near]);
  useEffect(() => {
    if (!near) return;
    const w = WAYS[at];
    asked.current = w.id;
    const i = new Image();
    i.onload = () => {
      if (asked.current !== w.id || !lamp.current) return;
      lamp.current.set(i, w.gloss);
      setLive(true);
    };
    i.src = pic(w.id, innerWidth * devicePixelRatio > 1700 && !isThrifty() ? 2560 : 1600);
  }, [at, near]);

  useStage(
    box,
    (dt, t) => {
      const l = lamp.current;
      const c = canvas.current;
      if (!l || !c) return;
      const h = hand.current;
      h.idle += dt;
      if (h.idle > 2.6) {
        // nobody is holding the lamp: it swings by itself
        h.tx = 0.5 + Math.cos(t * 0.42) * 0.3;
        h.ty = 0.44 + Math.sin(t * 0.61) * 0.26;
      }
      const k = 1 - Math.exp(-dt * (h.idle > 2.6 ? 1.4 : 7));
      h.x += (h.tx - h.x) * k;
      h.y += (h.ty - h.y) * k;
      l.draw(c.clientWidth, c.clientHeight, Math.min(devicePixelRatio || 1, 1.6), h.x * c.clientWidth, h.y * c.clientHeight, dt);
    },
    near,
  );

  const hold = (e: React.PointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    hand.current.tx = (e.clientX - r.left) / r.width;
    hand.current.ty = (e.clientY - r.top) / r.height;
    hand.current.idle = 0;
  };
  const w = WAYS[at];
  const H = page ? "h1" : "h2";
  return (
    <section className={`nm-mark${page ? " is-page" : ""}`} aria-label="The mark">
      <div className="nm-mark-stage" ref={box} onPointerMove={hold} onPointerDown={hold} data-live={live ? "1" : undefined}>
        <Pic view={w.id} sizes="100vw" />
        <canvas ref={canvas} role="img" aria-label={CLOTHS[w.id].alt} />
      </div>
      <div className="nm-mark-text">
        <div>
          <H className="nm-mid">One mark, made the way the cloth asks for</H>
          <p className="nm-small nm-mark-hint">Move the lamp over the cloth.</p>
        </div>
        <div className="nm-mark-ways" role="group" aria-label="Ways of making the mark">
          {WAYS.map((x, i) => (
            <button key={x.id} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
              {x.name}
            </button>
          ))}
        </div>
        <div className="nm-mark-way" aria-live="polite">
          <p>{w.text}</p>
          <p className="nm-small">
            On {w.on}, for example the{" "}
            <Link href={`${BASE}/product/${w.slug}/`} className="nm-link">
              {w.piece}
            </Link>
            .
          </p>
        </div>
        {!page && (
          <Link href={`${BASE}/craft/`} className="nm-btn nm-btn-line">
            More about the mark
          </Link>
        )}
      </div>
    </section>
  );
}
