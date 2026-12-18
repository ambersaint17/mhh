"use client";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

type Lanyard = { discord_status: "online" | "idle" | "dnd" | "offline"; activities: { type: number; name: string; state?: string; details?: string }[] };
const LABEL = { online: "Online on Discord", idle: "Away on Discord", dnd: "Busy on Discord", offline: "Offline on Discord" } as const;

/** Local time in the owner's time zone. Rendered after mount so the server and browser never disagree. */
export function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: SITE.timezone }).format(new Date()));
    f(); const id = setInterval(f, 20000); return () => clearInterval(id);
  }, []);
  return <span>{t ? `${t} local time (GMT+5:30)` : "GMT+5:30"}</span>;
}

/** Live Discord presence through the public Lanyard API; falls back to a static line if it is unreachable. */
export function DiscordStatus({ variant }: { variant: "pill" | "chip" }) {
  const [d, setD] = useState<Lanyard | null>(null);
  useEffect(() => {
    let off = false;
    const load = () => fetch(`https://api.lanyard.rest/v1/users/${SITE.discordId}`).then((r) => r.json()).then((j) => { if (!off && j?.success) setD(j.data); }).catch(() => {});
    load(); const id = setInterval(load, 60000); return () => { off = true; clearInterval(id); };
  }, []);
  const s = d?.discord_status ?? "offline";
  if (variant === "pill") return <span className="status"><i className="dot" />Open for commissions and management roles</span>;
  const playing = d?.activities?.find((a) => a.type === 0);
  return (
    <div className="chip">
      <span className="av" aria-hidden="true" />
      <div><b>{d ? LABEL[s] : "amber_saint17"}</b><small>{playing ? `Playing ${playing.name}` : "Replies on Discord most days"}</small></div>
    </div>
  );
}
