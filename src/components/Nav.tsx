"use client";
import { useEffect, useState } from "react";
import { Mark } from "./Mark";
import CommandPalette from "./CommandPalette";
import { SITE } from "@/lib/site";

const Sun = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>);
const Moon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>);
const Cmd = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>);

export default function Nav({ home = true }: { home?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as "dark" | "light") || "dark");
    const on = () => setScrolled(scrollY > 24);
    on(); addEventListener("scroll", on, { passive: true });
    const key = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); } };
    addEventListener("keydown", key);
    return () => { removeEventListener("scroll", on); removeEventListener("keydown", key); };
  }, []);
  const flip = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next; setTheme(next);
    try { localStorage.setItem("theme", next); } catch {}
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#060D2A" : "#EEF3FC");
  };
  const h = home ? "" : "/";
  return (
    <>
      <header className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="wrap nav-in">
          <a href="/" className="brand" aria-label="Amber Saint, home"><Mark /> Amber Saint</a>
          <nav className="nav-links" aria-label="Primary">
            <a href={`${h}#work`}>Work</a><a href={`${h}#services`}>Services</a><a href={`${h}#communities`}>Communities</a><a href={`${h}#reviews`}>Reviews</a><a href={`${h}#contact`}>Contact</a>
          </nav>
          <div className="nav-tools">
            <button className="icon-btn" onClick={() => setOpen(true)} aria-label="Open command menu (Ctrl or Command K)" title="Search and jump (Ctrl K)"><Cmd /></button>
            <button className="icon-btn" onClick={flip} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>{theme === "dark" ? <Sun /> : <Moon />}</button>
            <a className="btn btn-primary" href={SITE.cal} target="_blank" rel="noopener">Book a call</a>
          </div>
        </div>
      </header>
      <CommandPalette open={open} onClose={() => setOpen(false)} onTheme={flip} />
    </>
  );
}
