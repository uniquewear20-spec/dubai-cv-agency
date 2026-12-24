// app/api/agent/ready/route.ts — whether AI applications are open, for the pages that sell them. The same answer for
// everyone, kept for a minute at Vercel's edge, so a busy page doesn't ask the server for every visitor.
import { NextResponse, type NextRequest } from "next/server";
import { aiState } from "@/lib/agent/ready";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(req: NextRequest) {
  const state = await aiState(req.headers.get("x-vercel-oidc-token") ?? undefined);
  return NextResponse.json({ state }, { headers: { "Cache-Control": "public, max-age=0, must-revalidate", "Vercel-CDN-Cache-Control": "max-age=60, stale-while-revalidate=300" } });
}
