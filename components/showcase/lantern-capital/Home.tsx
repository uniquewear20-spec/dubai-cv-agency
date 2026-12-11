"use client";

// LANTERN CAPITAL, a fictional family office in the DIFC. Deep green, brass, walnut and cream;
// Newsreader for display, Figtree for text. Its working part is the risk profile: five questions, a
// lantern that fills with light as you answer, and an illustrative allocation that carries into the
// meeting request. It gives no advice. A Zenith Dubai concept.

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { EnquiryForm, type EnquiryLabels } from "../kit/EnquiryForm";
import { useReveal } from "../kit/hooks";
import { Img } from "../kit/Img";
import { sized } from "@/lib/showcase/media";
import { ASSETS, FAQ, FIRM, IMG, MEETINGS, QUESTIONS, SERVICES, STEPS, profileFor } from "@/lib/showcase/lantern-capital";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`lc-rv ${className}`}>
      {children}
    </div>
  );
}

function Lantern({ glow = 1, size = 22 }: { glow?: number; size?: number }) {
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 20 28" aria-hidden className="lc-lantern">
      <path d="M10 1v3M6 4h8l1 3H5z" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5 7h10l-1 15H6z" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5.8 8h8.4l-.9 13H6.7z" fill="#f3c86a" style={{ opacity: glow }} />
      <path d="M4 22h12v3H4z" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function Logo() {
  return (
    <span className="lc-logo">
      <Lantern size={16} />
      Lantern Capital
    </span>
  );
}

function Profile({ onUse }: { onUse: (s: string) => void }) {
  const [ans, setAns] = useState<number[]>([]);
  const step = ans.length;
  const done = step === QUESTIONS.length;
  const score = ans.reduce((a, x) => a + x + 1, 0);
  const p = done ? profileFor(score) : null;
  return (
    <section id="profile" className="lc-profile" aria-labelledby="lc-p-h">
      <div className="lc-profile-side">
        <div className="lc-big-lantern">
          <Lantern glow={0.12 + (step / QUESTIONS.length) * 0.88} size={110} />
        </div>
        <h2 id="lc-p-h">Your risk profile</h2>
        <p className="lc-lede">Five questions we would ask at a first meeting. Your answers stay in this page; nothing is stored or sent unless you choose to.</p>
        <p className="lc-note">An illustration, not advice. LANTERN CAPITAL is fictional and not regulated.</p>
      </div>
      <div className="lc-profile-main" aria-live="polite">
        {!done ? (
          <div className="lc-q">
            <p className="lc-q-n">
              Question {step + 1} of {QUESTIONS.length}
            </p>
            <h3>{QUESTIONS[step].q}</h3>
            <div className="lc-q-a">
              {QUESTIONS[step].a.map((a, i) => (
                <button key={a} type="button" onClick={() => setAns((x) => [...x, i])}>
                  {a}
                </button>
              ))}
            </div>
            {step > 0 && (
              <button type="button" className="lc-text-btn" onClick={() => setAns((x) => x.slice(0, -1))}>
                Back a question
              </button>
            )}
          </div>
        ) : (
          p && (
            <div className="lc-result">
              <p className="lc-q-n">Your answers suggest</p>
              <h3>{p.name}</h3>
              <p>{p.line}</p>
              <div className="lc-mix" role="img" aria-label={ASSETS.map((a, i) => `${a.name} ${p.mix[i]}%`).join(", ")}>
                {ASSETS.map((a, i) => (p.mix[i] ? <span key={a.id} style={{ flexGrow: p.mix[i], background: a.color }} /> : null))}
              </div>
              <ul className="lc-legend">
                {ASSETS.map((a, i) => (
                  <li key={a.id}>
                    <span style={{ background: a.color }} />
                    {a.name}
                    <strong>{p.mix[i]}%</strong>
                  </li>
                ))}
              </ul>
              <p className="lc-note">An illustrative mix for this profile. A real plan depends on the whole of your family&apos;s situation.</p>
              <div className="lc-result-cta">
                <button type="button" className="lc-btn" onClick={() => onUse(p.name)}>
                  Bring this to a meeting
                </button>
                <button type="button" className="lc-text-btn" onClick={() => setAns([])}>
                  Start again
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}

const LABELS: EnquiryLabels = {
  name: "Your name",
  email: "Email",
  interest: "A first meeting",
  message: "What you would like to talk about",
  send: "Request a meeting",
  sending: "Sending…",
  sent: "Thank you. LANTERN CAPITAL is a concept, so your request went to Zenith Dubai, who built this site. They will reply about a website like this one.",
  errs: {
    missing: "Please add your name and email.",
    email: "That email address doesn't look right.",
    rate: "Too many requests in a short time. Please try again later.",
    invalid: "Something went wrong with the form. Please try again.",
    unavailable: "Requests can't be sent right now. Please try again later.",
  },
};

const ROOMS = ["Reception, under the brass lantern", "The library", "The boardroom", "The terrace"];

export default function LanternHome() {
  const [profile, setProfile] = useState<string | null>(null);
  const [where, setWhere] = useState(MEETINGS[0]);
  const opts = [`${where}${profile ? `, with my ${profile.toLowerCase()} profile` : ""}`, "A call first"];
  return (
    <div className="lc">
      <a href="#profile" className="lc-skip">
        Skip to the risk profile
      </a>
      <header className="lc-bar">
        <a href="#top" aria-label="LANTERN CAPITAL, back to the top">
          <Logo />
        </a>
        <nav aria-label="Firm">
          <a href="#services">Services</a>
          <a href="#how">How we work</a>
          <a href="#profile">Risk profile</a>
          <a href="#firm">The firm</a>
        </nav>
        <a href="#contact" className="lc-btn lc-btn-small">
          Request a meeting
        </a>
      </header>
      <a className="lc-concept" href="#faq">
        Concept website. LANTERN CAPITAL is fictional.
      </a>
      <main>
        <section id="top" className="lc-hero" aria-labelledby="lc-h1">
          <picture>
            <source media="(max-width: 700px)" srcSet={[480, 800, 1200].map((w) => `${sized(IMG.heroTall, w)} ${w}w`).join(", ")} sizes="100vw" />
            <Img src={IMG.hero} alt="A glass office tower on a dark green stone base in morning light" eager sizes="100vw" widths={[800, 1200, 1600, 2000]} />
          </picture>
          <div className="lc-hero-copy">
            <h1 id="lc-h1">
              For the next generation, <em>and the one after</em>
            </h1>
            <p>A family office in the DIFC for families whose businesses, property and investments cross borders.</p>
          </div>
        </section>
        <section className="lc-about" aria-labelledby="lc-a-h">
          <div className="lc-about-img">
            <Img src={IMG.office} alt="A private office in walnut panelling with a green leather chair and the towers outside" sizes="(min-width: 900px) 55vw, 100vw" widths={[800, 1200, 1600]} />
          </div>
          <Reveal className="lc-about-copy">
            <h2 id="lc-a-h">A small firm on purpose</h2>
            <p>Each family works with two partners who know every holding by name. We hold no products of our own and take no commissions, so the only thing we sell is our judgement.</p>
          </Reveal>
        </section>
        <section id="services" className="lc-services" aria-labelledby="lc-s-h">
          <h2 id="lc-s-h">What we do</h2>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.name}>
                <span className="lc-svc-img">
                  <Img src={s.img} alt={s.alt} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
                </span>
                <h3>{s.name}</h3>
                <p>{s.line}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="lc-band" aria-label="A principle">
          <Img src={IMG.slats} alt="Golden light falling through timber slats onto a stone wall" sizes="100vw" widths={[800, 1200, 1600, 2000]} />
          <p>We measure ourselves in decades, and in whether the family still talks to each other.</p>
        </section>
        <section id="how" className="lc-how" aria-labelledby="lc-h-h">
          <div className="lc-how-img">
            <Img src={IMG.meeting} alt="Four people around a meeting table with papers and coffee, seen from behind" sizes="(min-width: 900px) 45vw, 100vw" widths={[800, 1200]} />
          </div>
          <div>
            <h2 id="lc-h-h">How we work</h2>
            <ol>
              {STEPS.map((s) => (
                <li key={s.t}>
                  <strong>{s.t}</strong>
                  <span>{s.d}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <Profile
          onUse={(p) => {
            setProfile(p);
            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        />
        <section id="firm" className="lc-firm" aria-labelledby="lc-f-h">
          <h2 id="lc-f-h">The firm</h2>
          <ul>
            {FIRM.map((f, i) => (
              <li key={f}>
                <span className="lc-firm-img">
                  <Img src={f} alt={ROOMS[i]} sizes="(min-width: 900px) 50vw, 100vw" widths={[480, 800, 1200]} />
                </span>
                <span>{ROOMS[i]}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="lc-fees" aria-labelledby="lc-fe-h">
          <h2 id="lc-fe-h">How we are paid</h2>
          <div className="lc-fees-cols">
            <p>One flat annual fee, agreed before we begin and reviewed each year. It covers every service on this page.</p>
            <p>No commissions, retrocessions or placement fees from banks, fund managers or developers. If one is ever offered, it goes to the family.</p>
            <p>Lawyers, auditors and custodians are paid directly by the family, at rates we negotiate on its behalf.</p>
          </div>
        </section>
        <section id="contact" className="lc-contact" aria-labelledby="lc-c-h">
          <div className="lc-contact-img">
            <Img src={IMG.dawn} alt="The city at dawn from a high floor, a green sofa and a lamp by the window" sizes="(min-width: 900px) 50vw, 100vw" widths={[800, 1200, 1600]} />
          </div>
          <div>
            <h2 id="lc-c-h">Request a meeting</h2>
            <p className="lc-lede">The first conversation is with a partner, without charge or obligation.</p>
            <fieldset>
              <legend>Where</legend>
              <div className="lc-chips">
                {MEETINGS.map((m) => (
                  <button key={m} type="button" aria-pressed={where === m} onClick={() => setWhere(m)}>
                    {m}
                  </button>
                ))}
              </div>
            </fieldset>
            {profile && <p className="lc-carry">Your profile, {profile.toLowerCase()}, will come with your request.</p>}
            <EnquiryForm key={opts[0]} site="lantern-capital" lang="en" labels={LABELS} prefix="lc" interestOptions={opts} footnote={<span className="lc-small">Sent to Zenith Dubai, who designed this concept.</span>} />
          </div>
        </section>
        <section id="faq" className="lc-faq" aria-labelledby="lc-q-h">
          <h2 id="lc-q-h">Questions</h2>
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
      <footer className="lc-footer">
        <Logo />
        <p className="lc-small">LANTERN CAPITAL is a fictional firm. It is not regulated, holds no money and gives no financial advice. Its services, fees and photographs are illustrative and AI-generated for this concept.</p>
        <p className="lc-small">
          <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
        </p>
      </footer>
    </div>
  );
}
