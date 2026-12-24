"use client";

// TERRAZZO & TEAK, a fictional interior design studio in Dubai. Terrazzo cream, teak, olive and brass,
// with a band of terrazzo drawn in code as the studio's mark: its chips take the colours of whatever
// you choose. Instrument Serif for display, Instrument Sans for text. Its working parts: a style quiz
// that composes a material board, a fit-out estimate, and the project enquiry. A Zenith Dubai concept.

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { CylinderCarousel, type CylinderItem } from "@/components/ui/3d-cylinder-carousel";
import { sized } from "@/lib/showcase/media";
import { aed, DETAILS, DIRS, FAQ, IMG, MARINA, MAT_NAMES, MATERIALS, PROCESS, PROJECTS, QUIZ, SCOPES, STEPS, type Dir } from "@/lib/showcase/terrazzo-teak";
import { EnquiryForm, type EnquiryLabels } from "../kit/EnquiryForm";
import { Img } from "../kit/Img";
import { useQuery } from "../kit/query";
import { BINDERS, SIZES } from "@/lib/showcase/terrazzo-teak-projects";
import { useReveal } from "../kit/hooks";
import { BRAND, Footer, Header, Terrazzo } from "./Chrome";
import StepAside from "@/components/showcase/kit/StepAside";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`tt2-rv ${className}`}>
      {children}
    </div>
  );
}

function Quiz({ onDone }: { onDone: (d: Dir) => void }) {
  const [picks, setPicks] = useState<Dir[]>([]);
  const step = picks.length;
  const done = step >= QUIZ.length;
  const tally = picks.reduce((a, d) => ({ ...a, [d]: (a[d] ?? 0) + 1 }), {} as Record<Dir, number>);
  const dir: Dir = done ? ((Object.keys(tally) as Dir[]).sort((a, b) => tally[b] - tally[a] || picks.indexOf(a) - picks.indexOf(b))[0] ?? "warm") : "warm";
  const d = DIRS[dir];
  return (
    <section id="quiz" className="tt2-quiz" aria-labelledby="tt2-q-h">
      <div className="tt2-quiz-head">
        <h2 id="tt2-q-h">Find your direction</h2>
        <p className="tt2-lede">Three choices, no wrong answers. At the end we put together a material board to start the conversation.</p>
        <ol className="tt2-quiz-steps" aria-label="Progress">
          {QUIZ.map((q, i) => (
            <li key={q.q} className={i < step ? "is-done" : i === step ? "is-now" : ""}>
              {i + 1}
            </li>
          ))}
        </ol>
      </div>
      {!done ? (
        <div className="tt2-quiz-body" aria-live="polite">
          <h3>{QUIZ[step].q}</h3>
          <div className="tt2-quiz-options">
            {QUIZ[step].options.map((o) => (
              <button key={o.label} type="button" onClick={() => setPicks((p) => [...p, o.dir])}>
                <span className="tt2-quiz-img">
                  <Img src={o.img} alt={o.alt} sizes="(min-width: 900px) 28vw, 90vw" widths={[480, 800]} />
                </span>
                <span>{o.label}</span>
              </button>
            ))}
          </div>
          {step > 0 && (
            <button type="button" className="tt2-text-btn" onClick={() => setPicks((p) => p.slice(0, -1))}>
              Back a question
            </button>
          )}
        </div>
      ) : (
        <div className="tt2-board" aria-live="polite">
          <div className="tt2-board-art">
            <Terrazzo seed={dir.length * 991 + 7} colors={d.palette} h={260} n={300} />
            <div className="tt2-board-swatches">
              {d.mats.map((m) => (
                <figure key={m}>
                  <span className="tt2-board-mat">
                    <Img src={MATERIALS[m]} alt={MAT_NAMES[m]} sizes="200px" widths={[480]} />
                  </span>
                  <figcaption>{MAT_NAMES[m]}</figcaption>
                </figure>
              ))}
            </div>
            <ul className="tt2-palette" aria-label="Palette">
              {d.palette.map((c) => (
                <li key={c} style={{ background: c }} title={c} />
              ))}
            </ul>
          </div>
          <div className="tt2-board-copy">
            <p className="tt2-board-kicker">Your direction</p>
            <h3>{d.name}</h3>
            <p>{d.line}</p>
            <div className="tt2-board-cta">
              <button type="button" className="tt2-btn" onClick={() => onDone(dir)}>
                Use this in my enquiry
              </button>
              <button type="button" className="tt2-text-btn" onClick={() => setPicks([])}>
                Start again
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Estimate({ onUse }: { onUse: (s: string) => void }) {
  const [scope, setScope] = useState<(typeof SCOPES)[number]["id"]>("refresh");
  const [area, setArea] = useState(180);
  const s = SCOPES.find((x) => x.id === scope)!;
  const lo = Math.round((s.rate[0] * area) / 1000) * 1000;
  const hi = Math.round((s.rate[1] * area) / 1000) * 1000;
  const text = `${s.name}, ${area} m², about ${aed(lo)} to ${aed(hi)}`;
  return (
    <section id="estimate" className="tt2-est" aria-labelledby="tt2-e-h">
      <div>
        <h2 id="tt2-e-h">What it might cost</h2>
        <p className="tt2-lede">A first idea of the budget for the work itself, before our design fee. The ranges are illustrations for this concept, not a quote.</p>
        <fieldset>
          <legend>What you have in mind</legend>
          <div className="tt2-scopes">
            {SCOPES.map((x) => (
              <button key={x.id} type="button" aria-pressed={scope === x.id} onClick={() => setScope(x.id)}>
                <strong>{x.name}</strong>
                <span>{x.line}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <label className="tt2-range">
          <span>
            Area <output>{area} m²</output>
          </span>
          <input type="range" min={40} max={800} step={10} value={area} aria-label="Area in square metres" onChange={(e) => setArea(Number(e.target.value))} />
        </label>
      </div>
      <div className="tt2-est-out" aria-live="polite">
        <p className="tt2-est-range">
          {aed(lo)} to {aed(hi)}
        </p>
        <p>
          {aed(s.rate[0])} to {aed(s.rate[1])} a square metre, and {s.weeks[0]} to {s.weeks[1]} weeks from the first drawing to the keys.
        </p>
        <button type="button" className="tt2-btn tt2-btn-line" onClick={() => onUse(text)}>
          Add this to my enquiry
        </button>
      </div>
    </section>
  );
}

const LABELS: EnquiryLabels = {
  name: "Your name",
  email: "Email",
  interest: "Your project",
  message: "Where it is, and what you would like to change",
  send: "Send the enquiry",
  sending: "Sending…",
  sent: "Thank you. TERRAZZO & TEAK is a concept, so your enquiry went to Zenith Dubai, who built this site. They will reply about a website like this one.",
  errs: {
    missing: "Please add your name and email.",
    email: "That email address doesn't look right.",
    rate: "Too many requests in a short time. Please try again later.",
    invalid: "Something went wrong with the form. Please try again.",
    unavailable: "Requests can't be sent right now. Please try again later.",
  },
};

const ROOMS = ["The living room, under the long teak wall", "The stair", "The kitchen", "The guest room"];

const DETAIL = ["A brass pull set into teak", "A curved teak corner", "A terrazzo step", "Olive velvet"];

/** Every project on one turning drum: drag, throw or use the arrow keys; the front one's story shows below. */
const DRUM: CylinderItem[] = [...PROJECTS, ...PROJECTS].map((p) => ({ src: p.img, alt: p.alt, title: p.name, caption: `${p.where}, ${p.year}` }));

function ProjectDrum() {
  const [i, setI] = useState(0);
  const p = PROJECTS[i % PROJECTS.length];
  return (
    <section className="tt2-index tt2-drum" aria-labelledby="tt2-i-h">
      <div className="tt2-drum-head">
        <h2 id="tt2-i-h">The projects</h2>
        <p className="tt2-small">Drag or throw the drum, or use the arrow keys. Click a side card to bring it round.</p>
      </div>
      <CylinderCarousel
        items={DRUM}
        total={PROJECTS.length}
        interval={5}
        tilt={-5}
        aspect={0.78}
        onChange={setI}
        className="tt2-cyl"
        renderFace={(it) => <Img src={it.src} alt={it.alt} sizes="(min-width: 1024px) 30vw, 70vw" widths={[480, 800]} />}
      />
      <div className="tt2-drum-foot">
        <p>{p.line}</p>
        <Link href={`/showcase/terrazzo-teak/${p.id}/`} className="tt2-btn tt2-btn-line">See this project and finish its {p.id === "cafe" ? "counter" : "floor"}</Link>
      </div>
    </section>
  );
}

export default function TerrazzoTeakHome() {
  const [dir, setDir] = useState<Dir | null>(null);
  const [est, setEst] = useState<string | null>(null);
  const toForm = () => document.getElementById("studio")?.scrollIntoView({ behavior: "smooth", block: "start" });
  const like = useQuery("like"), mixed = useQuery("mix"), from = PROJECTS.find((x) => x.id === like), [mixSize, mixBinder] = mixed.split("-");
  const mix = from ? [SIZES.find((x) => x.id === mixSize), BINDERS.find((x) => x.id === mixBinder)] : [];
  const seen = from ? `Something like the ${from.name.toLowerCase()}${mix[0] && mix[1] ? `, with a floor of ${mix[0].name.toLowerCase()}${mix[0].id === "palladiana" ? "" : " chips"} in ${mix[1].name.toLowerCase()}` : ""}` : "";
  const options = [...(seen ? [seen] : []), dir ? `A home in ${DIRS[dir].name.toLowerCase()}${est ? `: ${est}` : ""}` : est ? est : "A home to design", "A commercial space", "A call first"];
  return (
    <div className="tt2">
      <a href="#quiz" className="tt2-skip">
        Skip to the style quiz
      </a>
      <Header />
      <a className="tt2-concept" href="#faq">
        Concept website. TERRAZZO &amp; TEAK is fictional.
      </a>
      <StepAside tag=".tt2-concept" />
      <main>
        <section id="top" className="tt2-hero" aria-labelledby="tt2-h1">
          <picture>
            <source media="(max-width: 700px)" srcSet={[480, 800, 1200].map((w) => `${sized(IMG.heroTall, w)} ${w}w`).join(", ")} sizes="100vw" />
            <Img src={IMG.hero} alt="An apartment in Dubai Marina: terrazzo floors, a wall of teak shelving, olive velvet sofas and the towers beyond" eager sizes="100vw" widths={[800, 1200, 1600, 2000]} />
          </picture>
          <div className="tt2-hero-copy">
            <h1 id="tt2-h1">
              Rooms that <em>age well</em>
            </h1>
            <p>An interior design studio in Al Quoz. Homes, hotels and cafés in terrazzo, teak and the colours of the coast.</p>
          </div>
        </section>
        <Terrazzo seed={42} colors={BRAND} h={70} n={220} className="tt2-band" />
        <section id="projects" className="tt2-feature" aria-labelledby="tt2-f-h">
          <div className="tt2-feature-main">
            <Img src={IMG.living} alt="The Marina apartment: an olive sofa, a teak coffee table and an arc lamp on terrazzo" sizes="(min-width: 900px) 60vw, 100vw" widths={[800, 1200, 1600]} />
          </div>
          <Reveal className="tt2-feature-copy">
            <p className="tt2-kicker">Marina apartment, 2026</p>
            <h2 id="tt2-f-h">One long wall of teak</h2>
            <p>The owners wanted the sea from the kitchen. We took out two walls, laid one terrazzo floor through every room and gave the books, the television and the bar a single wall of quarter-sawn teak.</p>
            <dl>
              <div>
                <dt>Area</dt>
                <dd>210 m²</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>26 weeks</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>Full redesign</dd>
              </div>
            </dl>
            <Link href="/showcase/terrazzo-teak/marina/" className="tt2-btn tt2-btn-line tt2-feature-go">See the apartment and finish its floor</Link>
          </Reveal>
          <ul className="tt2-rooms">
            {MARINA.map((m, i) => (
              <li key={m}>
                <span className="tt2-room-img">
                  <Img src={m} alt={ROOMS[i]} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
                </span>
                <span>{ROOMS[i]}</span>
              </li>
            ))}
          </ul>
        </section>
        <ProjectDrum />
        <Quiz
          onDone={(d) => {
            setDir(d);
            toForm();
          }}
        />
        <section className="tt2-mats" aria-labelledby="tt2-m-h">
          <h2 id="tt2-m-h">Four materials</h2>
          <ul>
            {MATERIALS.map((m, i) => (
              <li key={m}>
                <span className="tt2-mat-img">
                  <Img src={m} alt={MAT_NAMES[i]} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
                </span>
                <span>{MAT_NAMES[i]}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="tt2-details" aria-label="Details">
          {DETAILS.map((d, i) => (
            <figure key={d}>
              <span className="tt2-detail-img">
                <Img src={d} alt={DETAIL[i]} sizes="(min-width: 900px) 50vw, 100vw" widths={[480, 800, 1200]} />
              </span>
              <figcaption>{DETAIL[i]}</figcaption>
            </figure>
          ))}
        </section>
        <section id="process" className="tt2-process" aria-labelledby="tt2-p-h">
          <h2 id="tt2-p-h">How we work</h2>
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.t}>
                <span className="tt2-process-img">
                  <Img src={PROCESS[i]} alt={s.alt} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
                </span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </section>
        <Estimate
          onUse={(s) => {
            setEst(s);
            toForm();
          }}
        />
        <section id="studio" className="tt2-studio" aria-labelledby="tt2-s-h">
          <div className="tt2-studio-img">
            <Img src={IMG.studio} alt="The studio: sample walls, models and drawings on long tables, the team at work" sizes="100vw" widths={[800, 1200, 1600]} />
          </div>
          <div className="tt2-studio-row">
            <div>
              <h2 id="tt2-s-h">Start a project</h2>
              <p>Tell us about the place and what you would like to change. We reply within two working days with a time to visit, and the first visit is free.</p>
              <dl>
                <div>
                  <dt>Studio</dt>
                  <dd>Warehouse 14, Al Quoz 1, Dubai</dd>
                </div>
                <div>
                  <dt>Open</dt>
                  <dd>Monday to Friday, 9:00 to 18:00, and by appointment on Saturdays</dd>
                </div>
              </dl>
              {seen && <p className="tt2-carry">Carried into your enquiry: {seen.charAt(0).toLowerCase() + seen.slice(1)}.</p>}
              {(dir || est) && (
                <p className="tt2-carry">
                  Carried into your enquiry: {dir ? DIRS[dir].name : ""}
                  {dir && est ? "; " : ""}
                  {est ?? ""}
                </p>
              )}
            </div>
            <EnquiryForm key={options[0]} site="terrazzo-teak" lang="en" labels={LABELS} prefix="tt2" interestOptions={options} footnote={<span className="tt2-small">Sent to Zenith Dubai, who designed this concept.</span>} />
          </div>
        </section>
        <section id="faq" className="tt2-faq" aria-labelledby="tt2-q2-h">
          <h2 id="tt2-q2-h">Questions</h2>
          <div>
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
