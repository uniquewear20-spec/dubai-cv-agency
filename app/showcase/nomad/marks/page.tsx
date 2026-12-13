import type { Metadata } from "next";
import { PRODUCTS, shotsOf } from "@/lib/showcase/nomad";
import { ShotImg } from "@/components/showcase/nomad/Shot";

// An unlisted proof sheet: every product's front, folded and close-up views with their stitched marks, for review.
export const metadata: Metadata = { title: "Mark placement review", robots: { index: false, follow: false } };

export default function MarksReview() {
  return (
    <div style={{ padding: "90px 20px 40px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "18px 22px" }}>
      {PRODUCTS.map((p) => (
        <section key={p.slug} id={p.slug}>
          <p style={{ margin: "0 0 4px", fontSize: 12 }}>{p.slug}</p>
          <div style={{ display: "flex", gap: 6 }}>
            {p.colours.slice(0, 1).flatMap((c) =>
              shotsOf(c)
                .filter((s) => s.src && s.kind !== "back" && s.kind !== "worn")
                .slice(0, 3)
                .map((s, i) => (
                  <div key={i} style={{ position: "relative", width: 140, aspectRatio: "4 / 5", overflow: "hidden", background: "#2a211c" }}>
                    <ShotImg shot={s} sizes="280px" widths={[600, 1200]} alt={s.alt} />
                  </div>
                )),
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
