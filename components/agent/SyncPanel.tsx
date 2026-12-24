"use client";
// components/agent/SyncPanel.tsx — keeping the work on all the customer's devices: off until they ask for it, encrypted
// on this device before it is stored, and deleted when they stop.

import { useState } from "react";
import { useAgent } from "./context";
import { Notice, fmtDate } from "./parts";

export default function SyncPanel() {
  const { k, lang, access, status, synced, syncOn, syncOff } = useAgent();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  if (!access) return null;
  const run = async () => { setBusy(true); setFailed(false); const ok = await syncOn(); setBusy(false); setFailed(!ok); };
  return (
    <div className="za-sync">
      <h3 className="za-h3">{k.sync.h}</h3>
      <p className="za-body-text">{synced ? `${k.sync.on}. ${k.sync.at(fmtDate(synced, lang))}.` : k.sync.off}</p>
      {!synced && <p className="za-hint">{k.sync.askBody}</p>}
      {failed && <Notice tone="error">{k.sync.fail}</Notice>}
      {status && !status.sync ? <p className="za-hint">{k.sync.unavailable}</p> : (
        <div className="za-actions">
          <button type="button" className="z-btn z-btn-quiet z-btn-small" disabled={busy || !status} onClick={() => void run()}>{synced ? k.sync.now : k.sync.ask}</button>
          {synced && <button type="button" className="za-textlink" disabled={busy} onClick={() => void syncOff()}>{k.sync.stop}</button>}
        </div>
      )}
    </div>
  );
}
