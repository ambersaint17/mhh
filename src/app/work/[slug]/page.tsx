import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { Arrow } from "@/components/Mark";
import { WORK, TOWER_MODULES } from "@/content/data";
import { SITE } from "@/lib/site";
import { workLd, personLd } from "@/lib/ld";

export const revalidate = 1800;
export function generateStaticParams() { return WORK.map((w) => ({ slug: w.slug })); }
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params; const w = WORK.find((x) => x.slug === slug); if (!w) return {};
  const title = `${w.title}: ${w.role}`; const desc = `${w.summary} ${w.outcome}`;
  return { title, description: desc, alternates: { canonical: `/work/${w.slug}` },
    openGraph: { type: "article", url: `${SITE.url}/work/${w.slug}`, title: `${title} | Amber Saint`, description: desc, images: [{ url: `/og/${w.slug}.png`, width: 1200, height: 630, alt: `${w.title} case study by Amber Saint` }] },
    twitter: { card: "summary_large_image", title: `${title} | Amber Saint`, description: desc, images: [`/og/${w.slug}.png`] } };
}

async function gh() {
  try {
    const r = await fetch(`https://api.github.com/repos/${SITE.towerRepo}`, { next: { revalidate: 1800 }, signal: AbortSignal.timeout(6000), headers: { Accept: "application/vnd.github+json", "User-Agent": "ambersaint-portfolio", ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) } });
    if (!r.ok) return null; const j = await r.json(); return { stars: j.stargazers_count as number, forks: j.forks_count as number };
  } catch { return null; }
}

export default async function Case({ params }: P) {
  const { slug } = await params; const i = WORK.findIndex((x) => x.slug === slug); if (i < 0) notFound();
  const w = WORK[i]; const others = WORK.filter((x) => x.slug !== slug); const stats = slug === "tower" ? await gh() : null;
  return (
    <>
      <Nav home={false} />
      <main id="main">
        <section className="cs-hero"><div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/#work">Work</a><span aria-hidden="true">/</span><span>{w.title}</span></nav>
          <h1>{w.title}</h1>
          <p className="lede">{w.summary}</p>
          <div className="cta-row"><a className="btn btn-primary" href={SITE.cal} target="_blank" rel="noopener">Book a call <Arrow /></a>{w.href && <a className="btn btn-ghost" href={w.href} target="_blank" rel="noopener">{w.hrefLabel}</a>}</div>
          <div className="cs-cover"><img src={w.cover} alt={`${w.title} cover artwork`} width={1600} height={1000} fetchPriority="high" /></div>
          <div className="facts">{w.context.map((c) => (<div className="fact" key={c.k}><small>{c.k}</small><b>{c.v}</b></div>))}</div>
        </div></section>

        <section className="section" style={{ paddingTop: 20 }}><div className="wrap cs-body">
          <div>
            <h2>What I did</h2>
            <p style={{ color: "var(--ink-2)", marginTop: 20 }}>{w.outcome}</p>
            {w.note && <p style={{ color: "var(--ink-3)", marginTop: 14, fontSize: 15 }}>{w.note}</p>}
            {stats && <div className="gh"><span><b>{stats.stars}</b>GitHub stars</span><span><b>{stats.forks}</b>forks</span></div>}
          </div>
          <div>
            <ul className="did">{w.did.map((d) => <li key={d}>{d}</li>)}</ul>
            {slug === "tower" && (<><h3 className="sub-h" style={{ marginTop: 40 }}>Modules</h3><div className="mods">{TOWER_MODULES.map((m) => <span className="tag" key={m}>{m}</span>)}</div>
              <div className="cta-row"><a className="btn btn-ghost" href={SITE.towerVideo} target="_blank" rel="noopener">Watch the walkthrough</a><a className="btn btn-ghost" href={SITE.discordServer} target="_blank" rel="noopener">Try it live on Discord</a></div></>)}
          </div>
        </div></section>

        <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
          <div className="next">{others.map((o) => (<a key={o.slug} href={`/work/${o.slug}`} className="card"><small>Next case study</small><h3>{o.title}</h3><span className="more">{o.role} <Arrow /></span></a>))}</div>
          <div className="book" style={{ marginTop: 20 }}><div><h2>Need this for your server?</h2><p style={{ marginTop: 14 }}>A 30-minute call is enough to tell if I'm the right person.</p></div><a className="btn btn-primary" href={SITE.cal} target="_blank" rel="noopener">Book a call <Arrow /></a></div>
        </div></section>
      </main>
      <Footer />
      <JsonLd data={[personLd(), ...workLd(w)]} />
    </>
  );
}
