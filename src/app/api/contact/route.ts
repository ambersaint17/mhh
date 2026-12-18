import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

/* Posts the contact form to a private Discord channel through a webhook kept in CONTACT_WEBHOOK_URL (Vercel env var).
   Protection: same-origin check, size cap, honeypot, timing trap, per-visitor and global rate limits, duplicate drop. */
export const runtime = "nodejs";
const hits = new Map<string, number[]>(); const seen = new Map<string, number>(); let global: number[] = [];
const clean = (v: unknown, n: number) => String(v ?? "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, n);

function limited(ip: string) {
  const now = Date.now(); global = global.filter((t) => now - t < 3.6e6);
  if (global.length >= 60) return true;
  const r = (hits.get(ip) || []).filter((t) => now - t < 3.6e6); r.push(now); hits.delete(ip); hits.set(ip, r);
  while (hits.size > 500) hits.delete(hits.keys().next().value as string);
  const over = r.filter((t) => now - t < 6e4).length > 3 || r.length > 8; if (!over) global.push(now); return over;
}
export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin) { try { const h = new URL(origin).host; if (h !== new URL(SITE.url).host && !/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(h) && !h.endsWith(".vercel.app")) return NextResponse.json({ error: "origin" }, { status: 403 }); } catch { return NextResponse.json({ error: "origin" }, { status: 403 }); } }
  const raw = await req.text(); if (raw.length > 8000) return NextResponse.json({ error: "size" }, { status: 413 });
  let b: Record<string, unknown>; try { b = JSON.parse(raw); } catch { return NextResponse.json({ error: "json" }, { status: 400 }); }
  if (b.website) return NextResponse.json({ ok: true });                         // honeypot: pretend success
  if (Number(b.t) < 2500) return NextResponse.json({ error: "too fast" }, { status: 400 }); // timing trap
  const ip = (req.headers.get("x-vercel-forwarded-for") || req.headers.get("x-real-ip") || "unknown").split(",")[0].trim();
  if (limited(ip)) return NextResponse.json({ error: "rate" }, { status: 429 });
  const d = { name: clean(b.name, 80), discord: clean(b.discord, 60), email: clean(b.email, 120), type: clean(b.type, 40), message: clean(b.message, 1800) };
  if (d.name.length < 2 || d.message.length < 15 || (!d.discord && !d.email)) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const key = Object.values(d).join("|").toLowerCase(); const now = Date.now();
  for (const [k, t] of seen) if (now - t > 6e5) seen.delete(k);
  if (seen.has(key)) return NextResponse.json({ ok: true }); seen.set(key, now);
  const hook = String(process.env.CONTACT_WEBHOOK_URL || "").trim().replace(/^["']+|["']+$/g, "");
  if (!/^https:\/\/(?:(?:ptb|canary)\.)?(?:discord|discordapp)\.com\/api(?:\/v\d+)?\/webhooks\/\d+\/[\w-]+/.test(hook)) return NextResponse.json({ error: "not configured" }, { status: 503 });
  const ping = process.env.CONTACT_PING_USER_ID || SITE.discordId;
  const e = (s: string) => s.replace(/([\\*_~|`>])/g, "\\$1");
  const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(8000), body: JSON.stringify({
    content: `<@${ping}> new enquiry`, allowed_mentions: { users: [ping] },
    embeds: [{ title: `${d.type || "Enquiry"} from ${e(d.name)}`, description: e(d.message), color: 0x2f5bff,
      fields: [{ name: "Discord", value: d.discord ? e(d.discord) : "not given", inline: true }, { name: "Email", value: d.email ? e(d.email) : "not given", inline: true }], footer: { text: SITE.url } }] }) }).catch(() => null);
  return r && r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "upstream" }, { status: 502 });
}
export function GET() { return NextResponse.json({ ok: true }); }
