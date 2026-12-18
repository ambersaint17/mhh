import Nav from "@/components/Nav";
import DitherSky from "@/components/DitherSky";
import Enter from "@/components/Enter";
import AskClaude from "@/components/AskClaude";
import ModelCard from "@/components/ModelCard";
import ContactForm from "@/components/ContactForm";
import { Clock, DiscordStatus } from "@/components/Live";
import { Arrow } from "@/components/Mark";
import { LEAD, OWN, SERVICES, WORK, REVIEWS, FAQ } from "@/content/data";
import { SITE } from "@/lib/site";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { personLd, faqLd, siteLd } from "@/lib/ld";

export const revalidate = 1800; // live member counts refresh at most every 30 minutes

async function counts() {
  const out: Record<string, number> = {};
  await Promise.all([...LEAD.flatMap((c) => c.codes), ...OWN.map((o) => o.code)].filter(Boolean).map(async (code) => {
    try {
      const r = await fetch(`https://discord.com/api/v10/invites/${code}?with_counts=true`, { next: { revalidate: 1800 }, signal: AbortSignal.timeout(6000), headers: { "User-Agent": "DiscordBot (https://ambersaint.vercel.app, 2.0)" } });
      if (!r.ok) return; const j = await r.json(); if (j.approximate_member_count) out[code] = j.approximate_member_count;
    } catch {}
  }));
  return out;
}
const fmt = (n: number) => (n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e3 ? (n / 1e3).toFixed(n >= 1e4 ? 0 : 1) + "K" : String(n));

export default async function Home() {
  const live = await counts();
  const cnt = (codes: string[]) => { const c = codes.map((k) => live[k]).find(Boolean); return c ? <em>{fmt(c)} members</em> : null; };
  const marquee = [...LEAD, ...LEAD].map((c, i) => <span key={i}>{c.name.replace(/<[^>]+>/g, "")}</span>);
  return (
    <>
      <Nav />
      <main id="main">
        <section className="hero" aria-labelledby="h1">
          <DitherSky />
          <div className="wrap hero-grid">
            <div>
              <Enter><DiscordStatus variant="pill" /></Enter>
              <Enter as="h1" delay={0.08}><span id="h1"><span className="sr">Amber Saint: </span>I run Discord communities and build their bots.</span></Enter>
              <Enter as="p" delay={0.16} className="lede">
                Project manager, server administrator and bot developer. <b>Three years</b> leading staff, growth and moderation across communities with <b>10M+ members</b> combined.
              </Enter>
              <Enter delay={0.24} className="cta-row">
                <a className="btn btn-primary" href={SITE.cal} target="_blank" rel="noopener">Book a call <Arrow /></a>
                <a className="btn btn-ghost" href="#work">See the work</a>
              </Enter>
              <Enter delay={0.32} className="hero-meta"><Clock /><span>Replies within a day</span></Enter>
            </div>
            <Enter delay={0.2} className="portrait">
              <img className="avatar" src="/img/avatar.webp" alt="Amber Saint's Roblox avatar: brown hair, glasses and a fur-collar jacket" width={821} height={1100} fetchPriority="high" />
              <DiscordStatus variant="chip" />
            </Enter>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }} aria-label="In numbers">
          <div className="wrap">
            <div className="stats">
              <div className="stat"><b>10M+</b><span>combined members across communities I've worked in</span></div>
              <div className="stat"><b>3 yrs</b><span>managing communities and building bots, side by side</span></div>
              <div className="stat"><b>{LEAD.length}</b><span>communities where I hold or held a leadership role</span></div>
              <div className="stat"><b>30+</b><span>slash commands in Tower, my open-source bot</span></div>
            </div>
            <div className="marquee" aria-hidden="true"><div className="marquee-track">{marquee}</div></div>
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-h">
          <div className="wrap">
            <div className="section-head"><h2 id="work-h">Selected work</h2><p>Three projects, each with what I owned and what came of it. Other work is under NDA for now.</p></div>
            <div className="work-grid">
              {WORK.map((w) => (
                <a key={w.slug} href={`/work/${w.slug}`} className="card work-card">
                  <div className="cover"><img src={w.cover} alt={`${w.title} cover artwork`} width={1600} height={1000} loading="lazy" decoding="async" /></div>
                  <div className="work-body">
                    <span className="role">{w.role}</span>
                    <h3>{w.title}</h3>
                    <p>{w.summary}</p>
                    <div className="tags">{w.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                    <span className="more">Read the case study <Arrow /></span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt" id="services" aria-labelledby="svc-h">
          <div className="wrap">
            <div className="section-head"><h2 id="svc-h">What you can hire me for</h2><p>Management first. Bots when a server needs a tool that does not exist yet.</p></div>
            <div className="services">{SERVICES.map((s) => (<div className="card service" key={s.t}><h3>{s.t}</h3><p>{s.d}</p></div>))}</div>
          </div>
        </section>

        <section className="section" id="communities" aria-labelledby="com-h">
          <div className="wrap">
            <div className="section-head"><h2 id="com-h">Where I lead</h2><p>Roles I hold or have held. Member counts are live from Discord where the server is public.</p></div>
            <div className="comm-cols">
              <div>
                <ul className="comm-list">{LEAD.map((c) => (<li key={c.name}><b>{c.name}{cnt(c.codes)}</b><span>{c.role}</span></li>))}</ul>
              </div>
              <div>
                <h3 className="sub-h">What I own</h3>
                <ul className="comm-list">{OWN.map((o) => (<li key={o.name}><b>{o.code ? <a className="link" href={`https://discord.gg/${o.code}`} target="_blank" rel="noopener">{o.name}</a> : o.name}{cnt([o.code])}</b><span>{o.role}{o.note ? `, ${o.note.toLowerCase()}` : ""}</span></li>))}</ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section alt" id="reviews" aria-labelledby="rev-h">
          <div className="wrap">
            <div className="section-head"><h2 id="rev-h">What people I've worked with say</h2><p>Unedited, from the people themselves, on Discord.</p></div>
            <div className="reviews">
              {REVIEWS.map((r) => (
                <figure className={`card review ${r.big ? "big" : ""}`} key={r.name} style={{ margin: 0 }}>
                  <blockquote style={{ margin: 0 }}><p>{r.text}</p></blockquote>
                  <figcaption className="who"><img src={r.img} alt="" width={48} height={48} loading="lazy" /><span><b>{r.name}</b><small>Discord</small></span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="ask-h">
          <div className="wrap ask">
            <div>
              <h2 id="ask-h">Skip the reading. Ask Claude.</h2>
              <p style={{ color: "var(--ink-2)", marginTop: 22, maxWidth: "28em" }}>Claude reads my site, my case studies and my GitHub, then tells you what I do and what to ask me. Press the button and it opens with the question ready.</p>
            </div>
            <AskClaude />
          </div>
        </section>

        <section className="section" aria-labelledby="ex-h" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head"><h2 id="ex-h">Also built</h2><p>3D models I made for fun. Tap one to spin it.</p></div>
            <div className="extras">
              <ModelCard name="BB-8" poster="/models/bb-8.webp" src="/models/bb-8.glb" />
              <ModelCard name="R2-D2" poster="/models/r2-d2.webp" src="/models/r2-d2.glb" />
              <div className="card" style={{ padding: 32, justifyContent: "center", gap: 14 }}>
                <h3 style={{ fontSize: 34 }}>Tower runs live</h3>
                <p style={{ color: "var(--ink-2)" }}>Verification, rules and daily questions all run on my own bot in my own server. Join and try it.</p>
                <a className="btn btn-ghost" href={SITE.discordServer} target="_blank" rel="noopener" style={{ alignSelf: "flex-start" }}>Join the server</a>
              </div>
            </div>
          </div>
        </section>

        <section className="section alt" id="faq" aria-labelledby="faq-h">
          <div className="wrap">
            <div className="section-head"><h2 id="faq-h">Questions people ask</h2></div>
            <div className="faq">{FAQ.map((f) => (<details key={f.q}><summary>{f.q}<i aria-hidden="true" /></summary><p>{f.a}</p></details>))}</div>
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="ct-h">
          <div className="wrap contact">
            <div className="book">
              <div><h2 id="ct-h">Let's talk about your server.</h2><p style={{ marginTop: 18 }}>A 30-minute call is the fastest way to find out if we fit. Bring the problem, I'll bring questions.</p></div>
              <a className="btn btn-primary" href={SITE.cal} target="_blank" rel="noopener">Book a call <Arrow /></a>
            </div>
            <div><h3 className="sub-h">Or send a brief</h3><ContactForm /></div>
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd data={[siteLd(), personLd(), faqLd()]} />
    </>
  );
}
