"use client";
import { useRef, useState } from "react";
import { PROJECT_TYPES } from "@/content/data";

type Errs = Partial<Record<"name" | "discord" | "email" | "message", string>>;
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "fail">("idle");
  const [errs, setErrs] = useState<Errs>({}); const born = useRef(Date.now());
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget); const v = (k: string) => String(f.get(k) || "").trim();
    const next: Errs = {};
    if (v("name").length < 2) next.name = "Add your name.";
    if (!v("discord") && !v("email")) { next.discord = "Add a Discord username or an email so I can reply."; }
    if (v("email") && !/^\S+@\S+\.\S+$/.test(v("email"))) next.email = "That email looks incomplete.";
    if (v("message").length < 15) next.message = "Tell me a little more, at least a sentence.";
    setErrs(next); if (Object.keys(next).length) return;
    setState("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: v("name"), discord: v("discord"), email: v("email"), type: v("type"), message: v("message"), website: v("website"), t: Date.now() - born.current }) });
      setState(r.ok ? "ok" : "fail");
    } catch { setState("fail"); }
  }
  if (state === "ok") return <div className="form-ok" role="status">Sent. I'll reply on Discord or by email with next steps.</div>;
  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="two">
        <div className="field"><label htmlFor="c-name">Your name</label><input id="c-name" name="name" autoComplete="name" aria-invalid={!!errs.name} />{errs.name && <span className="err">{errs.name}</span>}</div>
        <div className="field"><label htmlFor="c-type">What do you need</label><select id="c-type" name="type">{PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
      </div>
      <div className="two">
        <div className="field"><label htmlFor="c-discord">Discord username</label><input id="c-discord" name="discord" autoComplete="off" aria-invalid={!!errs.discord} />{errs.discord && <span className="err">{errs.discord}</span>}</div>
        <div className="field"><label htmlFor="c-email">Email (optional)</label><input id="c-email" name="email" type="email" autoComplete="email" aria-invalid={!!errs.email} />{errs.email && <span className="err">{errs.email}</span>}</div>
      </div>
      <div className="field"><label htmlFor="c-msg">About the project</label><textarea id="c-msg" name="message" aria-invalid={!!errs.message} />{errs.message && <span className="err">{errs.message}</span>}</div>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-primary" disabled={state === "sending"} style={{ justifySelf: "start" }}>{state === "sending" ? "Sending" : "Send the brief"}</button>
      {state === "fail" && <p className="err" role="alert" style={{ color: "#ff8f8f" }}>That did not send. Message me on Discord instead, or book a call above.</p>}
      <p className="form-note">I read every message myself and reply within a day.</p>
    </form>
  );
}
