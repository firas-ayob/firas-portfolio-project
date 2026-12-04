import React, { useState, useEffect, useRef, useContext, createContext } from "react";
import {
  Home, Layers, MousePointerClick, GraduationCap, User, Mail, Terminal, ShieldCheck, Smartphone, BookOpen,
  KeyRound, CalendarDays, Film, Server, Network, Compass, Eye, Check, ArrowUpRight, ArrowRight, ArrowLeft,
  ChevronRight, ChevronDown, Copy, X, Menu, Sun, Moon, Phone, Github, Linkedin, MapPin, Clock as ClockIcon, Play, Pause,
  RotateCcw, Plus, Trash2, Send, Info, TriangleAlert, Lock, FileText, Search, Command, CircleCheck, Image as ImageIcon, Upload,
} from "lucide-react";

const ICONS = {
  Home, Layers, MousePointerClick, GraduationCap, User, Mail, Terminal, ShieldCheck, Smartphone, BookOpen,
  KeyRound, CalendarDays, Film, Server, Network, Compass, Eye, Check, ArrowUpRight, ArrowRight, ArrowLeft,
  ChevronRight, ChevronDown, Copy, X, Menu, Sun, Moon, Phone, Github, Linkedin, MapPin, Clock: ClockIcon, Play, Pause,
  RotateCcw, Plus, Trash2, Send, Info, TriangleAlert, Lock, FileText, Search, Command, CircleCheck, ImageIcon, Upload,
};
export function Icon({ name, size = 18, className = "", ...p }) {
  const C = ICONS[name] || Info;
  return <C width={size} height={size} strokeWidth={1.75} aria-hidden="true" className={className} {...p} />;
}

export const cx = (...a) => a.filter(Boolean).join(" ");

export const Ctx = createContext({
});
export const useApp = () => useContext(Ctx);

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e2) {
      return false;
    }
  }
}

/* contrast helper */
const lum = (h) => {
  const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
export const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

/* ---------- layout ---------- */
export function Shell({ children, className = "", as: T = "div" }) {
  return (
    <T className="gutter">
      <div className={cx("mx-auto w-full max-w-[1200px]", className)}>{children}</div>
    </T>
  );
}

export function Eyebrow({ children, className = "" }) {
  return <p className={cx("font-mono text-xs uppercase tracking-[0.12em] text-muted", className)}>{children}</p>;
}

export function Chip({ children, className = "" }) {
  return (
    <span className={cx("inline-flex items-center border border-strong px-2 py-0.5 font-mono text-[11px] leading-5 text-ink", className)}>
      {children}
    </span>
  );
}

export function Btn({ variant = "primary", size = "md", icon, iconRight, className = "", children, as: T = "button", ...p }) {
  const base =
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-[4px] border font-semibold leading-none transition-colors duration-150 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper active:translate-y-px disabled:cursor-not-allowed disabled:opacity-40";
  const v = {
    primary: "border-accent bg-accent text-onaccent hover:border-ink hover:bg-ink hover:text-paper",
    secondary: "border-ink bg-transparent text-ink hover:bg-ink hover:text-paper",
    ghost: "border-transparent bg-transparent text-ink hover:border-line hover:bg-paper2",
  }[variant];
  const s = { sm: "h-8 px-3 text-xs", md: "h-10 px-4 text-sm", lg: "h-12 px-6 text-[15px]" }[size];
  return (
    <T className={cx(base, v, s, className)} {...p}>
      {icon ? <Icon name={icon} size={size === "sm" ? 14 : 16} /> : null}
      {children}
      {iconRight ? <Icon name={iconRight} size={size === "sm" ? 14 : 16} /> : null}
    </T>
  );
}

/* layout wrapper */
export function Box({ className = "", children }) {
  return <div className={className}>{children}</div>;
}

/* ---------- dialog behaviour ---------- */
export function useDialog(ref, onClose) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const el = ref.current;
    const prev = document.activeElement;
    const sel = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
    const list = () => Array.from(el.querySelectorAll(sel));
    const first = list()[0];
    (first || el).focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === "Escape") { e.stopPropagation(); closeRef.current(); return; }
      if (e.key === "Tab") {
        const f = list();
        if (!f.length) return;
        const a = f[0], b = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); }
        else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    const po = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = po;
      if (prev && prev.focus) prev.focus({ preventScroll: true });
    };
  }, []);
}

export function Overlay({ onClose, labelledBy, side = false, wide = false, children }) {
  const ref = useRef(null);
  useDialog(ref, onClose);
  return (
    <div className="fixed inset-0 z-[60]" role="presentation">
      <div className="absolute inset-0 bg-ink opacity-40" onClick={onClose} aria-hidden="true" />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={cx(
          "absolute flex flex-col overflow-hidden border-strong bg-paper text-ink outline-none",
          side
            ? "drawer-in inset-y-0 right-0 w-full max-w-[760px] border-l"
            : "page-in left-1/2 top-1/2 max-h-[calc(100%-32px)] w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 border " + (wide ? "max-w-[880px]" : "max-w-[640px]")
        )}
        style={side ? { paddingTop: "env(safe-area-inset-top,0px)", paddingBottom: "env(safe-area-inset-bottom,0px)" } : undefined}
      >
        {children}
      </div>
    </div>
  );
}

export function Tabs({ tabs, value, onChange, label }) {
  const refs = useRef({});
  const onKey = (e) => {
    const i = tabs.findIndex((t) => t.id === value);
    let n = null;
    if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
    if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = tabs.length - 1;
    if (n !== null) { e.preventDefault(); onChange(tabs[n].id); refs.current[tabs[n].id]?.focus(); }
  };
  return (
    <div role="tablist" aria-label={label} onKeyDown={onKey} className="no-scrollbar flex gap-0 overflow-x-auto border-b border-ink">
      {tabs.map((t) => {
        const on = t.id === value;
        return (
          <button
            key={t.id}
            ref={(el) => (refs.current[t.id] = el)}
            role="tab"
            id={"tab-" + t.id}
            aria-selected={on}
            aria-controls={"panel-" + t.id}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(t.id)}
            className={cx(
              "flex h-12 shrink-0 items-center gap-2 border-x border-t px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
              on ? "border-ink bg-ink text-paper" : "border-transparent text-muted hover:bg-paper2 hover:text-ink"
            )}
          >
            <Icon name={t.icon} size={16} />
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

/* ---------- page furniture ---------- */
export function Breadcrumb({ items }) {
  const { go } = useApp();
  return (
    <Box>
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted">
        {items.map((it, i) => (
          <React.Fragment key={it.label}>
            {i > 0 ? <Icon name="ChevronRight" size={12} /> : null}
            {it.to ? (
              <button type="button" onClick={() => go(it.to)} className="underline-offset-4 hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                {it.label}
              </button>
            ) : (
              <span aria-current="page" className="text-ink">{it.label}</span>
            )}
          </React.Fragment>
        ))}
      </nav>
    </Box>
  );
}

export function PageHead({ n, title, lede, crumbs }) {
  return (
    <div className="border-b border-ink pb-8 pt-8 md:pt-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Breadcrumb items={crumbs} />
        <span className="tnum font-mono text-xs text-muted">PAGE {String(n).padStart(2, "0")} / 06</span>
      </div>
      <h1 className="max-w-[18ch] text-[clamp(2.25rem,5.5vw,4rem)] font-extrabold leading-[1.04]">{title}</h1>
      {lede ? <p className="mt-4 max-w-[62ch] text-lg text-muted">{lede}</p> : null}
    </div>
  );
}

export function SectionHead({ label, title, children }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <Eyebrow className="mb-2">{label}</Eyebrow>
        <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
      </div>
      {children}
    </div>
  );
}

export function Diagram({ layers }) {
  return (
    <div className="border border-strong bg-paper2 p-4 md:p-6" role="img" aria-label={"Architecture diagram: " + layers.map((l) => l.nodes.map((n) => n.t).join(" and ")).join(", then ")}>
      {layers.map((l, i) => (
        <div key={i}>
          {l.edge ? (
            <div className="flex flex-col items-center py-2" aria-hidden="true">
              <div className="h-4 w-px bg-ink" />
              <span className="my-1 border border-line bg-paper px-2 py-0.5 font-mono text-[11px] text-muted">{l.edge}</span>
              <div className="h-4 w-px bg-ink" />
              <svg width="10" height="6" viewBox="0 0 10 6"><path d="M0 0h10L5 6z" fill="var(--ink)" /></svg>
            </div>
          ) : null}
          <div className="flex flex-wrap justify-center gap-3">
            {l.nodes.map((n) => (
              <div key={n.t} className={cx("min-w-[160px] max-w-full flex-1 basis-[200px] border bg-paper p-3", n.mine ? "border-accent shadow-[4px_4px_0_var(--accent)]" : "border-ink")}>
                {n.mine ? <span className="mb-1 inline-block bg-accent px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-onaccent">My scope</span> : null}
                <p className="text-sm font-bold">{n.t}</p>
                <p className="font-mono text-[11px] text-muted">{n.s}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function useClock() {
  const fmt = useRef(null);
  if (!fmt.current) {
    try { fmt.current = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kuala_Lumpur", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }); }
    catch (e) { fmt.current = null; }
  }
  const get = () => (fmt.current ? fmt.current.format(new Date()) : new Date().toTimeString().slice(0, 8));
  const [t, setT] = useState(get);
  useEffect(() => {
    const id = setInterval(() => setT(get()), 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export function Clock({ className = "" }) {
  const t = useClock();
  return (
    <span className={cx("tnum font-mono", className)}>
      {t} <span className="text-muted">MYT</span>
    </span>
  );
}

/* tiny pictograms for the demo reel */
export function Thumb({ kind }) {
  const line = "var(--ink)";
  if (kind === "canteen")
    return (
      <svg viewBox="0 0 160 100" className="h-full w-full" aria-hidden="true">
        <rect x="52" y="8" width="56" height="86" rx="8" fill="var(--paper)" stroke={line} strokeWidth="1.5" />
        <rect x="58" y="18" width="44" height="6" fill="var(--accent)" />
        <rect x="58" y="30" width="44" height="3" fill="var(--line)" /><rect x="58" y="30" width="28" height="3" fill="var(--accent)" />
        {[42, 52, 62].map((y) => <rect key={y} x="58" y={y} width="44" height="6" fill="var(--paper-2)" stroke="var(--line)" />)}
        <rect x="58" y="80" width="44" height="8" fill={line} />
      </svg>
    );
  if (kind === "mentor")
    return (
      <svg viewBox="0 0 160 100" className="h-full w-full" aria-hidden="true">
        <rect x="14" y="14" width="76" height="72" fill="var(--paper)" stroke={line} strokeWidth="1.5" />
        {[24, 34, 44, 54, 64].map((y, i) => <rect key={y} x="20" y={y} width={[40, 52, 30, 56, 20][i]} height="4" fill={i === 3 ? "var(--accent)" : "var(--line-strong)"} />)}
        <rect x="98" y="30" width="52" height="34" fill="var(--accent)" />
        <path d="M98 56 L90 66 L106 64Z" fill="var(--accent)" />
        <rect x="104" y="38" width="38" height="3" fill="var(--on-accent)" /><rect x="104" y="46" width="28" height="3" fill="var(--on-accent)" />
      </svg>
    );
  if (kind === "matrix" || kind === "cipher")
    return (
      <svg viewBox="0 0 160 100" className="h-full w-full" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4].map((c) => (
          <rect key={r + "-" + c} x={30 + c * 20} y={14 + r * 16} width="16" height="12" fill={(r * 3 + c * 2) % 5 < 2 ? "var(--accent)" : "var(--paper)"} stroke={line} strokeWidth="1" />
        )))}
      </svg>
    );
  return (
    <svg viewBox="0 0 160 100" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={14 + i * 28} y="16" width="22" height="68" fill={i === 1 ? "var(--accent)" : "var(--paper)"} stroke={line} strokeWidth="1.5" />
          <rect x={18 + i * 28} y="72" width="14" height="3" fill={i === 1 ? "var(--on-accent)" : "var(--line-strong)"} />
        </g>
      ))}
    </svg>
  );
}
