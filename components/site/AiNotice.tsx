"use client";
// components/site/AiNotice.tsx — says that AI applications aren't open right now, beside whatever sells or shows them.
// Nothing is drawn while they work, which the server is asked once per visit.

import { useEffect, useState } from "react";
import { AI_NOTE, type AiState } from "@/lib/offer/aiNote";
import { say, type Lang } from "@/lib/offer/l10n";

export type AiAnswer = "asking" | AiState | "failed";
let asked: Promise<AiAnswer> | null = null;

export function useAiState(ask = true): AiAnswer {
  const [state, setState] = useState<AiAnswer>("asking");
  useEffect(() => {
    if (!ask) return;
    let gone = false;
    asked ??= fetch("/api/agent/ready/").then(r => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(d => d.state as AiState).catch(() => { asked = null; return "failed" as const; });
    void asked.then(s => { if (!gone) setState(s); });
    return () => { gone = true; };
  }, [ask]);
  return state;
}

export default function AiNotice({ lang, kind = "pack" }: { lang: Lang; kind?: "pack" | "tool" }) {
  const state = useAiState();
  if (state !== "soon" && state !== "paused") return null;
  return (
    <>
      <style href="zenith-ai-note" precedence="medium">{CSS}</style>
      <p className="ai-note" role="status">{say(AI_NOTE[kind][state], lang)}</p>
    </>
  );
}

const CSS = `
.ai-note{margin:0 0 28px;padding:12px 16px;max-width:76ch;border-radius:14px;border:1px solid color-mix(in srgb,var(--z-gold) 45%,transparent);background:var(--z-gold-wash);color:var(--z-fg);font-size:15px;line-height:1.6}
.pp-who+.ai-note{margin:18px 0 4px}
`;
