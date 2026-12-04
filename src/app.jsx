import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { createRoot } from "react-dom/client";
import { Icon, Btn, Shell, Box, Ctx, Clock, Overlay, cx } from "./ui.jsx";
import { PAGES, CONFIG } from "./data.js";
import { HomePage, WorkPage, SandboxPage, JourneyPage, AboutPage, ContactPage, ProjectDrawer} from "./pages.jsx";

/* If any page or window throws while drawing, show a message with a way back
   instead of a blank white screen. */
class Boundary extends React.Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(err) { try { console.error(err); } catch (e) {} }
  componentDidUpdate(prev) { if (prev.resetKey !== this.props.resetKey && this.state.failed) this.setState({ failed: false }); }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
};
const pageFromHash = () => {
  try { const h = location.hash.replace("#", ""); return PAGES.some((p) => p.id === h) ? h : "home"; } catch (e) { return "home"; }
};

function Header({ page, go, dark, toggleTheme, menu, setMenu }) {
  const groups = [];
  PAGES.forEach((p) => {
    if (p.id === "contact") return;
    const g = groups.find((x) => x.name === p.group);
    if (g) g.items.push(p); else groups.push({ name: p.group, items: [p] });
  });
  const link = (p) => (
    <button key={p.id} type="button" onClick={() => go(p.id)} aria-current={page === p.id ? "page" : undefined} className={cx("relative h-16 px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent", page === p.id ? "text-ink" : "text-muted hover:text-ink")}>
      {p.label}
      <span className={cx("absolute inset-x-3 bottom-0 h-[3px] bg-accent transition-opacity", page === p.id ? "opacity-100" : "opacity-0")} />
    </button>
  );
  return (
    <header className="sticky z-40 border-b border-ink bg-paper" style={{ top: "env(safe-area-inset-top, 0px)" }}>
      <Shell>
        <div className="flex h-16 items-center justify-between gap-4">
          <button type="button" onClick={() => go("home")} aria-label={CONFIG.name + ", home"} className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper">
            <span className="grid h-9 w-9 place-items-center bg-ink font-mono text-sm font-bold text-paper" aria-hidden="true">FA</span>
            <span className="hidden text-sm font-bold leading-tight sm:block">Firas Ayob<span className="block font-mono text-[10px] font-normal uppercase tracking-wider text-muted">Software engineer</span></span>
          </button>

          <Box className="hidden lg:block">
            <nav aria-label="Primary" className="flex items-center">
              {groups.map((g, i) => (
                <div key={g.name} className={cx("flex items-center", i > 0 && "ml-2 border-l border-line pl-2")}>{g.items.map(link)}</div>
              ))}
              <div className="ml-2 border-l border-line pl-4">
                <Btn size="sm" variant={page === "contact" ? "secondary" : "primary"} aria-current={page === "contact" ? "page" : undefined} onClick={() => go("contact")}>Contact</Btn>
              </div>
            </nav>
          </Box>

          <div className="flex items-center gap-2">
            <span className="hidden text-xs xl:block"><Clock /></span>
            <button type="button" onClick={toggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} className="grid h-10 w-10 place-items-center border border-strong hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"><Icon name={dark ? "Sun" : "Moon"} size={18} /></button>
            <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? "Close menu" : "Open menu"} className="grid h-10 w-10 place-items-center border border-strong hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden"><Icon name={menu ? "X" : "Menu"} size={18} /></button>
          </div>
        </div>
      </Shell>
      {menu ? (
        <div id="mobile-menu" className="page-in border-t border-ink bg-paper lg:hidden">
          <Shell>
            <nav aria-label="Mobile" className="py-4">
              {[...groups, { name: "Contact", items: PAGES.filter((p) => p.id === "contact") }].map((g) => (
                <div key={g.name} className="mb-3">
                  <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-muted">{g.name}</p>
                  {g.items.map((p) => (
                    <button key={p.id} type="button" onClick={() => go(p.id)} aria-current={page === p.id ? "page" : undefined} className={cx("flex h-12 w-full items-center justify-between border-b border-line text-left text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent", page === p.id && "text-accent")}>
                      <span className="flex items-center gap-3"><Icon name={p.icon} size={18} />{p.label}</span>
                      {page === p.id ? <Icon name="Check" size={16} /> : <Icon name="ChevronRight" size={16} />}
                    </button>
                  ))}
                </div>
              ))}
            </nav>
          </Shell>
        </div>
      ) : null}
    </header>
  );
}

function Footer({ go }) {
  return (
    <footer className="border-t-4 border-ink bg-paper2">
      <Shell>
        <div className="grid gap-8 py-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="text-lg font-bold">{CONFIG.name}</p>
            <p className="mt-1 text-sm text-muted">{CONFIG.role}</p>
            <p className="mt-3 text-xs"><Clock /></p>
          </div>
          <nav aria-label="Footer"><p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-muted">Pages</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">{PAGES.map((p) => <li key={p.id}><button type="button" onClick={() => go(p.id)} className="py-1 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{p.label}</button></li>)}</ul>
          </nav>
          <Box>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-muted">Keyboard</p>
            <ul className="space-y-1 text-sm">
              <li><kbd className="border border-strong px-1.5 font-mono text-xs">1</kbd> to <kbd className="border border-strong px-1.5 font-mono text-xs">6</kbd> go to a page</li>
              <li><kbd className="border border-strong px-1.5 font-mono text-xs">Esc</kbd> close overlays</li>
            </ul>
          </Box>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line py-4 font-mono text-[11px] text-muted"><span> · FTMK, UTeM</span><span>Built with React, Tailwind CSS and Lucide</span></div>
      </Shell>
    </footer>
  );
}

function App() {
  const [page, setPage] = useState(pageFromHash);
  const [menu, setMenu] = useState(false);
  const [theme, setTheme] = useState(() => store.get("fa-theme", "system"));
  const [proj, setProj] = useState(null);
  const [tab, setTab] = useState("canteen");
  const [skill, setSkill] = useState(null);
  const [toasts, setToasts] = useState([]);
  const main = useRef(null);
  const tid = useRef(0);

  const toast = useCallback((msg, kind = "ok") => {
    const id = ++tid.current;
    setToasts((t) => [...t.slice(-2), { id, msg, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);
  const go = useCallback((id, o = {}) => {
    if (o.tab) setTab(o.tab);
    if (o.skill) setSkill(o.skill); else if (id === "work") setSkill(null);
    setPage(id);
    setMenu(false);
    try { if (location.hash !== "#" + id) location.hash = id; } catch (e) {}
  }, []);

  useEffect(() => {
    const h = () => { setPage(pageFromHash()); setMenu(false); };
    window.addEventListener("hashchange", h);
    return () => window.removeEventListener("hashchange", h);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    if (main.current) main.current.focus({ preventScroll: true });
  }, [page]);

  const prefersDark = () => { try { return window.matchMedia("(prefers-color-scheme: dark)").matches; } catch (e) { return false; } };
  useEffect(() => {
    const el = document.documentElement;
    if (theme === "light" || theme === "dark") el.setAttribute("data-theme", theme); else el.removeAttribute("data-theme");
  }, [theme]);
  const dark = theme === "dark" || (theme === "system" && prefersDark());
  const toggleTheme = () => { const n = dark ? "light" : "dark"; setTheme(n); store.set("fa-theme", n); };

  useEffect(() => {
    const k = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target;
      if (t && (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable)) return;
      if (document.querySelector('[aria-modal="true"]')) return;
      if (/^[1-6]$/.test(e.key)) go(PAGES[+e.key - 1].id);
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [go]);

  const ctx = useMemo(() => ({
    toast, go,
    openProject: (id) => setProj(id),
  }), [toast, go]);

  return (
    <Ctx.Provider value={ctx}>
      <a href="#main" onClick={(e) => { e.preventDefault(); main.current && main.current.focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
      <Header page={page} go={go} dark={dark} toggleTheme={toggleTheme} menu={menu} setMenu={setMenu} />
      <main id="main" ref={main} tabIndex={-1} className="page-in outline-none" key={page}>
        <Boundary resetKey={page} fallback={(
          <Shell>
            <div role="alert" className="py-24">
              <h1 className="text-3xl font-extrabold">This page could not be shown.</h1>
              <p className="mt-3 max-w-[56ch] text-muted">Something went wrong while drawing it. Your other pages are fine.</p>
              <Btn className="mt-6" onClick={() => go("home")}>Back to Home</Btn>
            </div>
          </Shell>
        )}>
        {page === "home" && <HomePage />}
        {page === "work" && <WorkPage skill={skill} setSkill={setSkill} />}
        {page === "sandbox" && <SandboxPage tab={tab} setTab={setTab} />}
        {page === "journey" && <JourneyPage />}
        {page === "about" && <AboutPage setSkill={setSkill} />}
        {page === "contact" && <ContactPage />}
        </Boundary>
      </main>
      <Footer go={go} />

      {proj ? (
        <Boundary resetKey={proj} fallback={(
          <Overlay onClose={() => setProj(null)} labelledBy="err-t">
            <div className="p-8">
              <h2 id="err-t" className="text-xl font-bold">This case study could not be shown.</h2>
              <p className="mt-2 text-muted">Close this window and try another project.</p>
              <Btn className="mt-5" onClick={() => setProj(null)}>Close</Btn>
            </div>
          </Overlay>
        )}>
          <ProjectDrawer id={proj} onClose={() => setProj(null)} onSwitch={setProj} />
        </Boundary>
      ) : null}

      <div className="pointer-events-none fixed inset-x-0 z-[90] flex flex-col items-center gap-2" style={{ bottom: "calc(16px + env(safe-area-inset-bottom, 0px))" }} aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} role="status" className={cx("toast-in pointer-events-auto flex max-w-[calc(100vw-32px)] items-center gap-2 border px-4 py-3 text-sm font-semibold", t.kind === "warn" ? "border-warn bg-paper text-warn" : "border-ink bg-ink text-paper")}>
            <Icon name={t.kind === "warn" ? "TriangleAlert" : "Check"} size={16} />{t.msg}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

createRoot(document.getElementById("root")).render(<App />);
