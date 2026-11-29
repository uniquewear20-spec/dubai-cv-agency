"use client";

// The page in the order of a landmark-tower site: the film as a full-screen video, a full-width
// picture, one line set large, then the residence, its design, its availability, the services, the
// coast, and a last invitation. Videos play muted and only while they are on screen.

import { useEffect, useRef, useState, type ReactNode } from "react";
import { FIGURES, FILM, IMG, type ImgKey } from "@/lib/showcase/villa-eclat";
import { sized } from "@/lib/showcase/media";

const pic = (k: ImgKey, w: number) => sized(IMG[k], w);

/** A muted loop that plays only while it is on screen, and never before it is near. */
function Loop({ src, poster, className }: { src: string; poster: ImgKey; className?: string }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    el.muted = true;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (el.preload !== "auto") el.preload = "auto";
        el.play().catch(() => {});
      } else el.pause();
    }, { rootMargin: "200px 0px", threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={v} className={className} src={src} poster={pic(poster, 1600)} muted loop playsInline preload="none" aria-hidden />
  );
}

/** The film, full screen behind the title; "Watch the film" opens it large, with controls. */
export function FilmHero() {
  const v = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    el.muted = true; // iOS plays inline only when muted is set on the element itself
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) el.pause();
    else el.play().catch(() => {});
  }, []);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const bg = v.current;
    addEventListener("keydown", key);
    bg?.pause();
    return () => {
      removeEventListener("keydown", key);
      bg?.play().catch(() => {});
    };
  }, [open]);
  return (
    <section className="ve-fh" id="top">
      <video ref={v} className="ve-fh-v" poster={pic("orbit", 1600)} autoPlay muted loop playsInline preload="auto" aria-hidden>
        <source src={FILM.phone} media="(max-width: 760px)" type="video/mp4" />
        <source src={FILM.desk} type="video/mp4" />
      </video>
      <div className="ve-fh-shade" aria-hidden />
      <p className="ve-fh-mark" aria-hidden><span>Villa</span><span>Éclat</span></p>
      <p className="ve-fh-sale">For sale, price on request</p>
      <h1 className="ve-fh-h1">The coast&rsquo;s newest landmark</h1>
      <button className="ve-fh-watch" onClick={() => setOpen(true)}>
        Watch the film
        <span aria-hidden className="ve-fh-play" />
      </button>
      <a className="ve-fh-down" href="#intro" aria-label="Scroll down"><span aria-hidden /></a>
      {open && (
        <div className="ve-player" role="dialog" aria-modal="true" aria-label="The film">
          <button className="ve-player-x" onClick={() => setOpen(false)} autoFocus>Close</button>
          <video className="ve-player-v" controls autoPlay playsInline muted>
            <source src={FILM.phone} media="(max-width: 760px)" type="video/mp4" />
            <source src={FILM.desk} type="video/mp4" />
          </video>
        </div>
      )}
    </section>
  );
}

/** The statement under the film. */
export function Intro() {
  return (
    <section className="ve-intro" id="intro">
      <h2>A beachfront villa drawn in curves: three white floors, six suites and eighty metres of private sand.</h2>
      <div className="ve-intro-v">
        <Loop src={FILM.door} poster="door" />
      </div>
    </section>
  );
}

/** A full-width picture between two sections. */
export function Wide({ k, alt }: { k: ImgKey; alt: string }) {
  return (
    <figure className="ve-wide">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={pic(k, 1600)} srcSet={`${pic(k, 1200)} 1200w, ${pic(k, 1600)} 1600w, ${pic(k, 2400)} 2400w`} sizes="100vw" alt={alt} loading="lazy" decoding="async" />
    </figure>
  );
}

/** One line set large in the middle of the page. */
export function Line() {
  return (
    <section className="ve-line">
      <p>Every room on the ground floor turns to the sea, and every evening the house lights itself against it.</p>
    </section>
  );
}

/** A section's name as a small outlined tag; with links it opens onto them. */
function Tag({ label, links }: { label: string; links?: [string, string][] }) {
  if (!links) return <p className="ve-tag">{label}</p>;
  return (
    <details className="ve-tag ve-tag-menu">
      <summary>{label}</summary>
      <ul>
        {links.map(([href, name]) => (
          <li key={href}><a href={href}>{name}</a></li>
        ))}
      </ul>
    </details>
  );
}

/** A section opening: a statement, its name, and below it films and pictures. */
function Open({ id, label, title, children, links }: { id: string; label: string; title: string; children?: ReactNode; links?: [string, string][] }) {
  return (
    <section className="ve-open" id={id} aria-labelledby={`${id}-h`}>
      <h2 className="ve-open-h" id={`${id}-h`}>{title}</h2>
      <Tag label={label} links={links} />
      {children}
    </section>
  );
}

export function Residence() {
  return (
    <Open id="residence" label="Residence" title="Ceilings of four metres and walls of glass: every room is drawn around the light off the Gulf." links={[["#design", "The design"], ["#services", "House services"], ["#coast", "The coast"]]}>
      <div className="ve-trio">
        <div><Loop src={FILM.rooms} poster="hall" /></div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={pic("living", 1200)} alt="The salon, two steps down to the sea" loading="lazy" decoding="async" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={pic("kitchen", 1200)} alt="The kitchen in green marble and oak" loading="lazy" decoding="async" />
      </div>
    </Open>
  );
}

export function Design() {
  return (
    <section className="ve-design" id="design" aria-labelledby="design-h">
      <div className="ve-design-body">
        <h2 id="design-h">A celebration of craft at every scale.</h2>
        <p>Three white floors are drawn in curves and carried on fluted columns, so the house reads from the beach as one long sweep of shade and glass. Inside, the materials are few and kept to the hand: green marble bound in brass, ribbed oak, terrazzo set with the house&rsquo;s sunburst, and cast bronze left to darken.</p>
        <Tag label="Design" />
      </div>
    </section>
  );
}

export function Availability() {
  return (
    <Open id="availability" label="For sale" title="For sale: four levels and 2,150 m² on a 3,400 m² beachfront plot, shown by private appointment, by day and at blue hour.">
      <div className="ve-avail">
        <div className="ve-avail-v">
          <Loop src={FILM.dusk} poster="day" />
        </div>
        <figure className="ve-avail-pic">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={pic("golden", 1200)} srcSet={`${pic("golden", 800)} 800w, ${pic("golden", 1200)} 1200w, ${pic("golden", 1600)} 1600w`} sizes="(max-width: 900px) 100vw, 34vw" alt="The salon at golden hour" loading="lazy" decoding="async" />
        </figure>
      </div>
      <ul className="ve-avail-figs">
        {FIGURES.map((f) => (
          <li key={f.label}>
            <span>{f.n}{f.unit && <small>{f.unit}</small>}</span>
            {f.label}
          </li>
        ))}
      </ul>
      <p className="ve-avail-cta">
        <a href="#viewing">Book a private viewing</a>
        <a href="#viewing">Request the brochure</a>
      </p>
    </Open>
  );
}

/** Every space of the house on its own: a large picture or film beside its name and one line,
 *  alternating sides, grouped as the house is lived in. */
const SPACES: { group: string; title: string; line: string; img: ImgKey; film?: string }[] = [
  { group: "Living", title: "The salon", line: "Two steps down, so the sea sits at eye level from the sofas.", img: "living" },
  { group: "Living", title: "The dining room", line: "A table for fourteen, under four hundred glass rods.", img: "dining" },
  { group: "Living", title: "The kitchen", line: "Green marble, a brass edge, and the sea at the sink.", img: "kitchen" },
  { group: "Entertaining", title: "The bar", line: "Black lacquer, brass and mirror, for the late hours.", img: "bar" },
  { group: "Entertaining", title: "The wine cellar", line: "Glass walls and bronze racks, kept at fourteen degrees below the salon.", img: "wine" },
  { group: "Entertaining", title: "The cinema", line: "Eight reclining velvet seats and a screen the width of the room.", img: "cinema" },
  { group: "Entertaining", title: "The library", line: "Fluted oak shelves and a rolling brass ladder.", img: "library" },
  { group: "Wellness", title: "The gym", line: "A wall of glass onto the sunken garden.", img: "gym" },
  { group: "Wellness", title: "The bath", line: "The travertine bath at the window, the Gulf beyond it.", img: "bath" },
  { group: "Private", title: "The principal suite", line: "A bedroom, two dressing rooms and a terrace of its own.", img: "suite" },
  { group: "Private", title: "The roof terrace", line: "A long sofa, a fire pit and olive trees, facing the sunset.", img: "roof" },
  { group: "Outdoors", title: "The pool terrace, from noon to dusk", line: "Travertine, loungers and the infinity pool, as the lanterns come on.", img: "poolDay", film: FILM.pool },
];

export function Spaces() {
  const groups = [...new Set(SPACES.map((s) => s.group))];
  return (
    <section className="ve-spaces" id="spaces" aria-label="The spaces">
      {groups.map((g) => (
        <div key={g} className="ve-spaces-group">
          <p className="ve-tag">{g}</p>
          {SPACES.filter((s) => s.group === g).map((s, i) => (
            <article key={s.title} className={`ve-space${i % 2 ? " is-flip" : ""}`}>
              <figure>
                {s.film ? (
                  <Loop src={s.film} poster={s.img} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={pic(s.img, 1600)} srcSet={`${pic(s.img, 1200)} 1200w, ${pic(s.img, 1600)} 1600w, ${pic(s.img, 2400)} 2400w`} sizes="(max-width: 900px) 100vw, 60vw" alt={s.title} loading="lazy" decoding="async" />
                )}
              </figure>
              <div>
                <h3>{s.title}</h3>
                <p>{s.line}</p>
              </div>
            </article>
          ))}
        </div>
      ))}
    </section>
  );
}

export function Services() {
  return (
    <section className="ve-svc" id="services" aria-labelledby="services-h">
      <div className="ve-svc-pair">
        <div className="ve-svc-text">
          <h2 id="services-h">The house team<br />A private hotel of your own</h2>
          <p>A resident house manager, a chef on call, security through the night and a driver at the forecourt. The villa is cared for when you are away, and ready the hour you arrive.</p>
          <Tag label="Services" />
        </div>
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={pic("hall", 1200)} srcSet={`${pic("hall", 800)} 800w, ${pic("hall", 1200)} 1200w, ${pic("hall", 1600)} 1600w`} sizes="(max-width: 900px) 100vw, 50vw" alt="The entrance hall and its stair" loading="lazy" decoding="async" />
        </figure>
      </div>
      <div className="ve-svc-pair is-flip">
        <figure>
          <Loop src={FILM.spa} poster="spa" />
        </figure>
        <div className="ve-svc-text">
          <h3>The spa<br />Water, light and quiet</h3>
          <p>A twenty-metre pool under a plaster vault lit by six round skylights, a hammam, a gym that opens to the garden and a cinema for twelve.</p>
          <Tag label="Services" />
        </div>
      </div>
    </section>
  );
}

export function Coast() {
  return (
    <Open id="coast" label="The coast" title="Eighty metres of private beach, with the city's skyline across the water.">
      <div className="ve-coast">
        <div className="ve-coast-v">
          <Loop src={FILM.coast} poster="reveal" />
        </div>
        <figure className="ve-coast-pic">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={pic("reveal", 1200)} alt="The villa among the palms, from above the beach" loading="lazy" decoding="async" />
        </figure>
      </div>
    </Open>
  );
}

export function More() {
  return (
    <section className="ve-more" aria-labelledby="more-h">
      <h2 id="more-h">Explore more</h2>
      <a className="ve-more-cta" href="#viewing">Contact us</a>
      <p className="ve-more-or">or explore</p>
      <ul>
        <li><a href="#services">Services</a></li>
        <li><a href="#availability">Availability</a></li>
        <li><a href="#design">Design</a></li>
        <li><a href="#coast">The coast</a></li>
      </ul>
    </section>
  );
}
