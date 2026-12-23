// Vivagno's photographs (1,239 files, about 60 MB) are too heavy for this repository. They wait online in one archive
// (sites/vivagno/archive.json). A build fetches it once, checks it, keeps it in the build cache and unpacks it, so the next
// build does not depend on the network.
import { createHash } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { unzipSync } from "fflate";
import source from "@/sites/vivagno/archive.json";

const KEPT = path.join(process.cwd(), ".next", "cache", "vivagno", `${source.sha256}.zip`);
const right = (b: Uint8Array) => createHash("sha256").update(b).digest("hex") === source.sha256;

async function archive(): Promise<Uint8Array | null> {
  const kept = await readFile(KEPT).catch(() => null);
  if (kept && right(kept)) return kept;
  for (let i = 1; i <= 5; i++) {
    try {
      const r = await fetch(source.url, { signal: AbortSignal.timeout(120_000), cache: "no-store" });
      if (r.ok) {
        const got = new Uint8Array(await r.arrayBuffer());
        if (right(got)) {
          const part = `${KEPT}.${process.pid}.${Date.now()}`;
          await mkdir(path.dirname(KEPT), { recursive: true });
          await writeFile(part, got);
          await rename(part, KEPT);
          return got;
        }
      }
      if (r.status === 403 || r.status === 404) break;
    } catch {
      /* try again */
    }
    await new Promise((done) => setTimeout(done, 700 * i));
  }
  return null;
}

let unpacked: Promise<Map<string, Uint8Array>> | undefined;
async function unpack() {
  const zip = await archive();
  if (!zip) console.warn("Vivagno: the picture archive could not be reached, so its pages are built without photographs");
  // inside the archive the files may sit in a folder of their own: they are known by the part from "products/" or "editorial/" on
  return new Map(Object.entries(zip ? unzipSync(zip) : {}).map(([name, data]) => [name.replace(/^.*?(?=(?:products|editorial)\/)/, ""), data]));
}

/** One file, by the name the pages use: "editorial/day-shore-1800.webp" */
export async function picture(name: string): Promise<Uint8Array | null> {
  unpacked ??= unpack();
  return (await unpacked).get(name) ?? null;
}
