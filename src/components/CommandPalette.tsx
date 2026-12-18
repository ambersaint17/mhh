"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { SITE, askClaudeUrl } from "@/lib/site";

type Item = { label: string; hint: string; run: () => void };
export default function CommandPalette({ open, onClose, onTheme }: { open: boolean; onClose: () => void; onTheme: () => void }) {
  const [q, setQ] = useState(""); const [i, setI] = useState(0); const inp = useRef<HTMLInputElement>(null);
  const go = (u: string, blank = false) => () => { onClose(); blank ? window.open(u, "_blank", "noopener") : (location.href = u); };
  const items: Item[] = useMemo(() => [
    { label: "Book a call", hint: "cal.com", run: go(SITE.cal, true) },
    { label: "Ask Claude about Amber", hint: "claude.ai", run: go(askClaudeUrl, true) },
    { label: "Selected work", hint: "Section", run: go("/#work") },
    { label: "Budget Growth case study", hint: "Page", run: go("/work/budget-growth") },
    { label: "Pixel Interactive case study", hint: "Page", run: go("/work/pixel-interactive") },
    { label: "Tower case study", hint: "Page", run: go("/work/tower") },
    { label: "Services", hint: "Section", run: go("/#services") },
    { label: "Communities", hint: "Section", run: go("/#communities") },
    { label: "Reviews", hint: "Section", run: go("/#reviews") },
    { label: "Contact form", hint: "Section", run: go("/#contact") },
    { label: "Tower on GitHub", hint: "github.com", run: go(SITE.tower, true) },
    { label: "Join the Discord server", hint: "discord.gg", run: go(SITE.discordServer, true) },
    { label: "Toggle light and dark theme", hint: "Theme", run: () => { onTheme(); onClose(); } },
  ], []); // eslint-disable-line
  const list = items.filter((x) => x.label.toLowerCase().includes(q.toLowerCase()));
  useEffect(() => { if (open) { setQ(""); setI(0); setTimeout(() => inp.current?.focus(), 30); } }, [open]);
  useEffect(() => { setI(0); }, [q]);
  if (!open) return null;
  return (
    <div className="pal-back" onMouseDown={onClose} role="presentation">
      <div className="pal" role="dialog" aria-modal="true" aria-label="Command menu" onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
          if (e.key === "ArrowDown") { e.preventDefault(); setI((n) => Math.min(list.length - 1, n + 1)); }
          if (e.key === "ArrowUp") { e.preventDefault(); setI((n) => Math.max(0, n - 1)); }
          if (e.key === "Enter") { list[i]?.run(); }
        }}>
        <input ref={inp} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Jump to a page, or open a link" aria-label="Search commands" />
        <ul role="listbox">
          {list.map((x, n) => (
            <li key={x.label} role="option" aria-selected={n === i}><button onMouseEnter={() => setI(n)} onClick={x.run}>{x.label}<small>{x.hint}</small></button></li>
          ))}
          {!list.length && <li><button disabled>Nothing matches that</button></li>}
        </ul>
      </div>
    </div>
  );
}
