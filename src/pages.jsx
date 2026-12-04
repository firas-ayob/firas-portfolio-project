import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Icon, Btn, Chip, Shell, Eyebrow, Box, Tabs, Overlay, PageHead, SectionHead, Diagram, Clock, Thumb, cx, useApp, copyText,
} from "./ui.jsx";
import { ImageSlot } from "./media.jsx";
import { CanteenSim, MentorSim, CipherSim, CipherDemo, StorySim } from "./sims.jsx";
import {
  CONFIG, isPlaceholder, PAGES, CATS, PROJECTS, SKILLS, SKILL_GROUPS, COURSES, EDU, PRINCIPLES,
} from "./data.js";

const byId = (id) => PROJECTS.find((p) => p.id === id);
const catLabel = (id) => CATS.find((c) => c.id === id)?.label;

function Ph({ children }) {
  return isPlaceholder(children) || /\[[^\]]+\]/.test(String(children)) ? (
    <span className="border border-dashed border-strong px-1 font-mono text-[0.92em] text-muted">{children}</span>
  ) : (
    <>{children}</>
  );
}

/* ---------- next / previous (zero dead ends) ---------- */
function PageNav({ current }) {
  const { go } = useApp();
  const i = PAGES.findIndex((p) => p.id === current);
  const prev = PAGES[(i - 1 + PAGES.length) % PAGES.length];
  const next = PAGES[(i + 1) % PAGES.length];
  return (
    <Box>
      <nav aria-label="Previous and next page" className="grid border-t border-ink sm:grid-cols-2">
        {[[prev, "Previous", "ArrowLeft"], [next, "Next", "ArrowRight"]].map(([p, l, ic], k) => (
          <button key={l} type="button" onClick={() => go(p.id)} className={cx("group flex items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent", k === 1 && "sm:border-l sm:border-ink sm:flex-row-reverse sm:text-right")}>
            <span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted group-hover:text-paper">{l}</span>
              <span className="block text-xl font-bold">{p.label}</span>
              <span className="block text-sm text-muted group-hover:text-paper">{p.blurb}</span>
            </span>
            <Icon name={ic} size={22} />
          </button>
        ))}
      </nav>
    </Box>
  );
}

/* =========================== HOME =========================== */
export function HomePage() {
  const { go, openProject } = useApp();
  const feat = byId("socratic");
  const jumps = PAGES.filter((p) => p.id !== "home");
  return (
    <>
      <Shell>
        <section className="grid gap-10 pb-16 pt-10 md:pt-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow className="mb-6">Portfolio · FTMK, UTeM</Eyebrow>
            <h1 className="text-[clamp(2.6rem,6.4vw,5rem)] font-extrabold leading-[1.0]">Software, and the systems it runs on.</h1>
            <p className="mt-6 max-w-[56ch] text-lg text-muted">
              I'm Firas, a software engineering undergraduate. I build full-stack web apps and native Android apps, and I work down to the Apache config, the firewall and the TLS certificate that they depend on.
            </p>
            <Box className="mt-8 inline-block">
              <div className="flex flex-wrap gap-3">
                <Btn size="lg" iconRight="ArrowRight" onClick={() => go("work")}>View my work</Btn>
                <Btn size="lg" variant="secondary" onClick={() => go("contact")}>Get in touch</Btn>
              </div>
            </Box>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <ImageSlot id="portrait" kind="portrait" alt="Portrait of Muhammad Firas bin Ayob" className="w-[160px] sm:w-[180px]" />
            <Box>
              <aside aria-label="Spec sheet" className="border-t-4 border-ink bg-paper2">
                <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-[11px] uppercase tracking-wider text-muted"><span>Spec sheet</span><span>Rev 2026.11</span></div>
                <dl className="divide-y divide-line text-sm">
                  {[
                    ["Name", CONFIG.name],
                    ["Role", "Full-stack / mobile developer"],
                    ["Programme", "Software Engineering, FTMK, UTeM"],
                    ["Location", CONFIG.location],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[96px_1fr] gap-3 px-4 py-3"><dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>
                  ))}
                  <div className="grid grid-cols-[96px_1fr] gap-3 px-4 py-3"><dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Local time</dt><dd className="text-sm"><Clock /></dd></div>
                  <div className="grid grid-cols-[96px_1fr] gap-3 px-4 py-3">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Status</dt>
                    <dd className="flex items-center gap-2 font-semibold"><span className="live-dot inline-block h-2.5 w-2.5 rounded-full bg-ok" aria-hidden="true" />Open to internships</dd>
                  </div>
                </dl>
              </aside>
            </Box>
          </div>
        </section>
      </Shell>

      <div className="border-y border-ink bg-paper2">
        <Shell>
          <section className="grid items-center gap-10 py-16 lg:grid-cols-2" aria-labelledby="feat-h">
            <div>
              <Eyebrow className="mb-3">Featured project · {feat.kicker}</Eyebrow>
              <h2 id="feat-h" className="text-3xl font-bold md:text-4xl">{feat.title}</h2>
              <p className="mt-4 max-w-[52ch] text-lg text-muted">{feat.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">{feat.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Btn iconRight="ArrowUpRight" onClick={() => openProject("socratic")}>Read the case study</Btn>
                <Btn variant="secondary" onClick={() => go("sandbox", { tab: "mentor" })}>Try the simulator</Btn>
              </div>
            </div>
            <Box>
              <div className="grid gap-0 border border-ink bg-paper sm:grid-cols-[1fr_0.9fr]" aria-hidden="true">
                <div className="border-b border-ink p-4 font-mono text-[12px] leading-6 sm:border-b-0 sm:border-r">
                  <p className="text-muted">for (int i = 0; i &lt;= 5; i++)</p>
                  <p className="bg-accent px-1 text-onaccent">&nbsp;&nbsp;sum += a[i];</p>
                  <p className="text-muted">// a has 5 elements</p>
                </div>
                <div className="p-4">
                  <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-muted">Mentor</p>
                  <p className="text-sm font-semibold">What is the last index you can safely read from a five-element array?</p>
                </div>
              </div>
            </Box>
          </section>
        </Shell>
      </div>

      <Shell>
        <section className="py-16" aria-labelledby="jump-h">
          <SectionHead label="Quick jump" title={<span id="jump-h">Where to next</span>} />
          <Box>
            <ul className="grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3">
              {jumps.map((p, i) => (
                <li key={p.id} className="bg-paper last:sm:col-span-2">
                  <button type="button" onClick={() => go(p.id)} className="group flex h-full w-full flex-col justify-between gap-8 p-6 text-left transition-colors hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent">
                    <div className="flex items-center justify-between"><Icon name={p.icon} size={22} /><span className="tnum font-mono text-xs text-muted group-hover:text-paper">{String(i + 2).padStart(2, "0")} / 06</span></div>
                    <div><p className="text-xl font-bold">{p.label}</p><p className="mt-1 text-sm text-muted group-hover:text-paper">{p.blurb}</p></div>
                  </button>
                </li>
              ))}
            </ul>
          </Box>
        </section>

        <section className="pb-20" aria-labelledby="reel-h">
          <SectionHead label="Demo reel" title={<span id="reel-h">Four interactive previews</span>}>
            <Btn variant="ghost" iconRight="ArrowRight" onClick={() => go("sandbox")}>Open the sandbox</Btn>
          </SectionHead>
          <Box>
            <ul className="no-scrollbar -mx-1 flex snap-x gap-4 overflow-x-auto px-1 pb-3">
              {[
                ["canteen", "Canteen Tracker", "Add, inspect and delete purchases against RM30."],
                ["mentor", "Socratic Mentor", "Edit the code. Ask for a hint. Watch the telemetry."],
                ["cipher", "Columnar Cipher", "Encrypt and decrypt with a keyword and watch the grid fill."],
                ["story", "Ad Storyboard", "Scrub through a five-frame product ad."],
              ].map(([k, t, d]) => (
                <li key={k} className="w-[260px] shrink-0 snap-start">
                  <button type="button" onClick={() => go("sandbox", { tab: k })} className="group block w-full border border-ink bg-paper text-left transition-shadow hover:shadow-[4px_4px_0_var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper">
                    <div className="aspect-[8/5] border-b border-ink bg-paper2"><Thumb kind={k} /></div>
                    <div className="p-4"><p className="font-bold">{t}</p><p className="mt-1 text-sm text-muted">{d}</p></div>
                  </button>
                </li>
              ))}
            </ul>
          </Box>
        </section>
      </Shell>
      <Shell><PageNav current="home" /></Shell>
    </>
  );
}

/* =========================== WORK =========================== */
function ProjectRow({ p }) {
  const { openProject } = useApp();
  return (
    <li className="grid gap-4 border-t border-ink px-2 py-6 md:grid-cols-[280px_1fr] md:gap-6 md:px-4">
      <ImageSlot id={"proj-" + p.id} icon={p.icon} alt={p.title + " screenshot"} />
      <button type="button" onClick={() => openProject(p.id)} className="group flex min-w-0 flex-col gap-3 p-2 text-left transition-colors hover:bg-paper2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent">
        <span className="flex items-start justify-between gap-4">
          <span className="min-w-0">
            <span className="block font-mono text-[11px] uppercase tracking-wider text-muted">{p.code} · {p.kicker}</span>
            <span className="mt-1 block text-xl font-bold leading-tight md:text-2xl">{p.title}</span>
          </span>
          <Icon name="ArrowUpRight" size={22} className="mt-1 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
        <span className="block max-w-[58ch] text-sm text-muted">{p.summary}</span>
        <span className="flex flex-wrap gap-1.5">
          <span className="mb-1 block w-full font-mono text-[11px] uppercase tracking-wider text-accent">{catLabel(p.cat)}</span>
          {p.stack.slice(0, 5).map((s) => <Chip key={s}>{s}</Chip>)}
          {p.stack.length > 5 ? <Chip>+{p.stack.length - 5}</Chip> : null}
        </span>
      </button>
    </li>
  );
}

export function WorkPage({ skill, setSkill }) {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return PROJECTS.filter((p) => (cat === "all" || p.cat === cat) && (!skill || p.skills.includes(skill)) && (!s || (p.title + " " + p.summary + " " + p.stack.join(" ")).toLowerCase().includes(s)));
  }, [cat, q, skill]);
  const count = (id) => PROJECTS.filter((p) => (id === "all" || p.cat === id) && (!skill || p.skills.includes(skill))).length;
  const clear = () => { setCat("all"); setQ(""); setSkill(null); };
  return (
    <>
      <Shell>
        <PageHead n={2} crumbs={[{ label: "Home", to: "home" }, { label: "Work" }]} title="Eight projects, from the server up." lede="Filter by kind of work, then open any project for the problem, the architecture, the stack and what I contributed." />
        <section className="py-10" aria-label="Project archive">
          <Box>
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
                {CATS.map((c) => {
                  const on = cat === c.id;
                  const n = count(c.id);
                  return (
                    <button key={c.id} type="button" aria-pressed={on} disabled={n === 0 && !on} onClick={() => setCat(c.id)} className={cx("inline-flex h-10 items-center gap-2 border px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:cursor-not-allowed disabled:opacity-40", on ? "border-ink bg-ink text-paper" : "border-strong hover:border-ink hover:bg-paper2")}>
                      {c.label}<span className="tnum font-mono text-[11px] opacity-80">{n}</span>
                    </button>
                  );
                })}
              </div>
              <div className="relative">
                <label htmlFor="wq" className="sr-only">Search projects</label>
                <Icon name="Search" size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input id="wq" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or tech" className="h-10 w-full border border-strong bg-paper pl-9 pr-3 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent md:w-64" />
              </div>
            </div>
          </Box>
          {skill ? (
            <p className="mb-6 flex flex-wrap items-center gap-3 text-sm" role="status">
              Showing projects that use
              <button type="button" onClick={() => setSkill(null)} className="inline-flex items-center gap-1 border border-accent bg-soft px-2 py-1 font-mono text-xs font-semibold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent" aria-label={"Remove skill filter " + SKILLS[skill]}>{SKILLS[skill]}<Icon name="X" size={12} /></button>
            </p>
          ) : null}
          <p className="mb-2 font-mono text-xs text-muted" role="status">Showing <span className="tnum">{list.length}</span> of {PROJECTS.length}</p>
          {list.length ? (
            <Box><ul className="border-b border-ink">{list.map((p) => <ProjectRow key={p.id} p={p} />)}</ul></Box>
          ) : (
            <div className="border border-dashed border-strong p-10 text-center">
              <p className="text-lg font-bold">No projects match these filters.</p>
              <p className="mx-auto mt-1 max-w-[44ch] text-sm text-muted">Clear the filters to see all eight projects again.</p>
              <Btn className="mt-5" variant="secondary" onClick={clear}>Clear filters</Btn>
            </div>
          )}
        </section>
      </Shell>
      <Shell><PageNav current="work" /></Shell>
    </>
  );
}

export function ProjectDrawer({ id, onClose, onSwitch }) {
  const { go } = useApp();
  const i = PROJECTS.findIndex((p) => p.id === id);
  const p = PROJECTS[i];
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const scroller = useRef(null);
  useEffect(() => { if (scroller.current) scroller.current.scrollTop = 0; }, [id]);
  useEffect(() => {
    const k = (e) => {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") onSwitch(next.id);
      if (e.key === "ArrowLeft") onSwitch(prev.id);
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [id]);
  const courseFor = COURSES.filter((c) => c.related.includes(p.id));
  return (
    <Overlay onClose={onClose} labelledBy="cs-title" side>
      <div className="flex items-center justify-between gap-3 border-b border-ink px-4 py-3 md:px-6">
        <nav aria-label="Case study breadcrumb" className="min-w-0 truncate font-mono text-xs text-muted">Work <Icon name="ChevronRight" size={12} className="inline" /> Case study <Icon name="ChevronRight" size={12} className="inline" /> <span className="text-ink">{p.code}</span></nav>
        <div className="flex shrink-0 items-center gap-1">
          <Btn size="sm" variant="ghost" aria-label={"Previous project: " + prev.title} onClick={() => onSwitch(prev.id)}><Icon name="ArrowLeft" size={16} /></Btn>
          <Btn size="sm" variant="ghost" aria-label={"Next project: " + next.title} onClick={() => onSwitch(next.id)}><Icon name="ArrowRight" size={16} /></Btn>
          <Btn size="sm" variant="secondary" aria-label="Close case study" icon="X" onClick={onClose}>Close</Btn>
        </div>
      </div>
      <div ref={scroller} className="flex-1 overflow-y-auto px-4 py-8 md:px-8">
        <Box>
          <p className="font-mono text-[11px] uppercase tracking-wider text-accent">{catLabel(p.cat)} · {p.kicker}</p>
          <h2 id="cs-title" className="mt-2 text-3xl font-extrabold leading-tight md:text-4xl">{p.title}</h2>
          <p className="mt-3 text-lg text-muted">{p.summary}</p>
        </Box>

        <ImageSlot id={"proj-" + p.id} icon={p.icon} alt={p.title + " screenshot"} className="mt-8" />
        <section className="mt-10"><Eyebrow className="mb-2">Problem</Eyebrow><p className="max-w-[62ch]">{p.problem}</p></section>
        <section className="mt-10"><Eyebrow className="mb-3">Architecture</Eyebrow><Diagram layers={p.diagram} /></section>
        {p.id === "cipher" ? <section className="mt-10"><Eyebrow className="mb-3">Try the algorithm</Eyebrow><CipherDemo /></section> : null}
        <section className="mt-10"><Eyebrow className="mb-3">Tech stack</Eyebrow><div className="flex flex-wrap gap-2">{p.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div></section>
        <section className="mt-10">
          <Eyebrow className="mb-3">My contribution</Eyebrow>
          <ul className="space-y-3">{p.contribution.map((c) => <li key={c} className="flex gap-3"><Icon name="Check" size={18} className="mt-0.5 shrink-0 text-accent" /><span>{c}</span></li>)}</ul>
        </section>
        {courseFor.length ? (
          <section className="mt-10"><Eyebrow className="mb-3">Coursework behind it</Eyebrow><div className="flex flex-wrap gap-2">{courseFor.map((c) => <Chip key={c.id}>{c.title}</Chip>)}</div></section>
        ) : null}
        <div className="mt-10 flex flex-wrap gap-3 border-t border-ink pt-6">
          {p.demo ? <Btn iconRight="ArrowUpRight" onClick={() => { onClose(); go("sandbox", { tab: p.demo.tab }); }}>{p.demo.label}</Btn> : null}
          {p.repo ? <Btn as="a" variant="secondary" icon="Github" href={p.repo} target="_blank" rel="noopener noreferrer">View code</Btn> : null}
          <Btn variant="secondary" onClick={() => { onClose(); go("contact"); }}>Ask me about this</Btn>
        </div>
      </div>
    </Overlay>
  );
}

/* =========================== SANDBOX =========================== */
export function SandboxPage({ tab, setTab }) {
  const tabs = [
    { id: "canteen", label: "Canteen Tracker", icon: "Smartphone" },
    { id: "mentor", label: "Socratic Mentor", icon: "Terminal" },
    { id: "cipher", label: "Columnar Cipher", icon: "KeyRound" },
    { id: "story", label: "Ad Storyboard", icon: "Film" },
  ];
  return (
    <>
      <Shell>
        <PageHead n={3} crumbs={[{ label: "Home", to: "home" }, { label: "Sandbox" }]} title="Use the work, don't just read about it." lede="Four working simulators built from my own projects. Each one is here to be touched: drag, tap, type and see what the interface does back." />
        <section className="py-10" aria-label="Interactive demos">
          <Box><Tabs tabs={tabs} value={tab} onChange={setTab} label="Demos" /></Box>
          <div role="tabpanel" id={"panel-" + tab} aria-labelledby={"tab-" + tab} className="page-in border-x border-b border-ink p-4 md:p-8" key={tab}>
            {tab === "canteen" && <CanteenSim />}
            {tab === "mentor" && <MentorSim />}
            {tab === "cipher" && <CipherSim />}
            {tab === "story" && <StorySim />}
          </div>
        </section>
      </Shell>
      <Shell><PageNav current="sandbox" /></Shell>
    </>
  );
}

/* =========================== JOURNEY =========================== */
export function JourneyPage() {
  const { openProject, go } = useApp();
  const [open, setOpen] = useState("utem");
  const [course, setCourse] = useState("hci");
  const c = COURSES.find((x) => x.id === course);
  return (
    <>
      <Shell>
        <PageHead n={4} crumbs={[{ label: "Home", to: "home" }, { label: "Academic Journey" }]} title="Where I'm studying, and what it taught me." lede="A short timeline, the coursework that matters for software roles, and the projects each course produced." />
        <section className="grid gap-12 py-12 lg:grid-cols-[1fr_1fr]" aria-label="Education timeline">
          <Box>
            <ol className="relative border-l-2 border-ink pl-8">
              {EDU.map((e) => {
                const on = open === e.id;
                return (
                  <li key={e.id} className="relative pb-10 last:pb-0">
                    <span className={cx("absolute -left-[41px] top-1 h-4 w-4 border-2 border-ink", e.real ? "bg-accent" : "bg-paper")} aria-hidden="true" />
                    <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : e.id)} className="group w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper">
                      <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider"><span className={e.real ? "text-accent" : "text-muted"}>{e.status}</span></span>
                      <span className="mt-1 flex items-start justify-between gap-3">
                        <span className="text-xl font-bold leading-snug"><Ph>{e.inst}</Ph></span>
                        <Icon name="ChevronDown" size={20} className={cx("mt-1 shrink-0 transition-transform", on && "rotate-180")} />
                      </span>
                      <span className="mt-1 block text-muted"><Ph>{e.program}</Ph></span>
                    </button>
                    {on ? (
                      <div className="page-in mt-4 border border-line bg-paper2 p-4">
                        {e.unit ? <p className="mb-3 font-mono text-xs text-muted">{e.unit}</p> : null}
                        <ul className="space-y-2 text-sm">{e.points.map((pt) => <li key={pt} className="flex gap-2"><Icon name="ChevronRight" size={14} className="mt-1 shrink-0" />{pt}</li>)}</ul>
                        {e.projects.length ? (
                          <div className="mt-4 flex flex-wrap gap-2">{e.projects.map((id) => <button key={id} type="button" onClick={() => openProject(id)} className="inline-flex h-8 items-center gap-1 border border-ink px-2 text-xs font-semibold hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{byId(id).title}<Icon name="ArrowUpRight" size={12} /></button>)}</div>
                        ) : null}
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </Box>

          <div>
            <Eyebrow className="mb-3">Relevant coursework</Eyebrow>
            <Box>
              <div role="tablist" aria-label="Coursework" className="grid grid-cols-2 gap-px border border-ink bg-ink">
                {COURSES.map((x) => (
                  <button key={x.id} role="tab" type="button" aria-selected={course === x.id} onClick={() => setCourse(x.id)} className={cx("p-3 text-left text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent", course === x.id ? "bg-ink text-paper" : "bg-paper hover:bg-paper2")}>{x.title}</button>
                ))}
              </div>
              <div role="tabpanel" className="border border-t-0 border-ink p-5">
                <p className="text-lg font-semibold">{c.title}</p>
                <p className="mt-2 text-muted">{c.text}</p>
                {c.related.length ? (
                  <div className="mt-4"><p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted">Where it shows up</p>
                    <div className="flex flex-wrap gap-2">{c.related.map((id) => <Btn key={id} size="sm" variant="secondary" iconRight="ArrowUpRight" onClick={() => openProject(id)}>{byId(id).title}</Btn>)}</div></div>
                ) : null}
              </div>
            </Box>
            <Eyebrow className="mb-3 mt-10">Milestones</Eyebrow>
            <ul className="divide-y divide-line border-y border-line text-sm">
              {[["Workshop 2, Track 1", "Socratic Code Mentor", "socratic"], ["Network & System Security Project", "SecureVault", "securevault"], ["Mobile App Development", "Canteen Tracker and NoteKeeper", "canteen"], ["Cryptography", "Columnar Transposition Cipher", "cipher"],["Object-Oriented Programming", "FitProfile Gym System", "fitprofile"],].map(([a, b, id]) => (
                <li key={a}><button type="button" onClick={() => openProject(id)} className="flex w-full items-center justify-between gap-4 py-3 text-left hover:bg-paper2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"><span><span className="font-semibold">{a}</span><span className="block text-muted">{b}</span></span><Icon name="ArrowUpRight" size={16} /></button></li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted">Milestones are listed by project, without dates.</p>
          </div>
        </section>
      </Shell>
      <Shell><PageNav current="journey" /></Shell>
    </>
  );
}

/* =========================== ABOUT =========================== */
export function AboutPage({ setSkill }) {
  const { openProject, go } = useApp();
  const [sel, setSel] = useState("php");
  const used = PROJECTS.filter((p) => p.skills.includes(sel));
  const count = (s) => PROJECTS.filter((p) => p.skills.includes(s)).length;
  return (
    <>
      <Shell>
        <PageHead n={5} crumbs={[{ label: "Home", to: "home" }, { label: "About" }]} title="How I work, with the evidence." lede="Three habits I rely on, each tied to a project you can open, and a skills map that links every skill to the work that used it." />

        <section className="grid items-start gap-10 py-12 md:grid-cols-[1fr_260px]" aria-label="Engineering philosophy">
          <div>
          <Eyebrow className="mb-3">Engineering philosophy</Eyebrow>
          <p className="max-w-[28ch] text-3xl font-bold leading-tight md:text-4xl">Build it so that someone else can understand it, run it and trust it.</p>
          <p className="mt-5 max-w-[62ch] text-muted">A feature is finished when the person using it knows what the system is doing, and when the system underneath is safe to leave running. That is why I like working across both the interface and the infrastructure.</p>
          </div>
          <ImageSlot id="portrait" kind="portrait" alt="Portrait of Muhammad Firas bin Ayob" className="w-full max-w-[260px] md:justify-self-end" />
        </section>

        <section className="pb-12" aria-label="Personal qualities">
          <Box>
            <ul className="grid gap-px border border-ink bg-ink md:grid-cols-3">
              {PRINCIPLES.map((q) => (
                <li key={q.id} className="flex flex-col bg-paper p-6">
                  <Icon name={q.icon} size={24} className="text-accent" />
                  <h3 className="mt-4 text-lg font-bold">{q.title}</h3>
                  <p className="mt-2 text-sm text-muted">{q.text}</p>
                  <p className="mt-4 border-t border-line pt-4 text-sm"><span className="font-mono text-[11px] uppercase tracking-wider text-accent">Evidence </span>{q.proof}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{q.evidence.map((id) => <Btn key={id} size="sm" variant="secondary" iconRight="ArrowUpRight" onClick={() => openProject(id)}>{byId(id).title}</Btn>)}</div>
                </li>
              ))}
            </ul>
          </Box>
        </section>

        <section className="border-t border-ink py-12" aria-labelledby="skills-h">
          <SectionHead label="Skills matrix" title={<span id="skills-h">Skills, grouped by domain</span>} />
          <p className="-mt-4 mb-8 max-w-[62ch] text-sm text-muted">Skills are tied to projects instead of being self-rated. Pick a skill to see where it was used. The number is how many featured projects use it.</p>
          <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
            <Box>
              <div className="border border-ink">
                {SKILL_GROUPS.map((g, gi) => (
                  <div key={g.id} className={cx("grid gap-3 p-4 sm:grid-cols-[160px_1fr]", gi > 0 && "border-t border-line")}>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{g.label}</p>
                    <div className="flex flex-wrap gap-2" role="group" aria-label={g.label}>
                      {g.skills.map((s) => (
                        <button key={s} type="button" aria-pressed={sel === s} onClick={() => setSel(s)} className={cx("inline-flex h-9 items-center gap-2 border px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper", sel === s ? "border-accent bg-accent text-onaccent" : "border-strong hover:border-ink hover:bg-paper2")}>
                          {SKILLS[s]}{count(s) ? <span className="tnum font-mono text-[11px] opacity-80">{count(s)}</span> : null}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Box>
            <div className="border border-ink bg-paper2 p-5" aria-live="polite">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Evidence for</p>
              <p className="mt-1 text-xl font-bold">{SKILLS[sel]}</p>
              {used.length ? (
                <>
                  <ul className="mt-4 divide-y divide-line border-y border-line">{used.map((p) => <li key={p.id}><button type="button" onClick={() => openProject(p.id)} className="flex w-full items-center justify-between gap-3 py-3 text-left text-sm font-semibold hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{p.title}<Icon name="ArrowUpRight" size={16} /></button></li>)}</ul>
                  <Btn className="mt-4" size="sm" variant="secondary" onClick={() => go("work", { skill: sel })}>Filter the Work page</Btn>
                </>
              ) : (
                <p className="mt-3 text-sm text-muted">Part of my core stack. None of the featured projects is built around it.</p>
              )}
            </div>
          </div>
        </section>

      </Shell>
      <Shell><PageNav current="about" /></Shell>
    </>
  );
}

/* =========================== CONTACT =========================== */
function ContactRow({ icon, label, value, href }) {
  const { toast } = useApp();
  const [done, setDone] = useState(false);
  const ph = isPlaceholder(value);
  const copy = async () => {
    const ok = await copyText(value);
    if (ok) { setDone(true); toast(label + " copied to clipboard"); setTimeout(() => setDone(false), 2000); }
    else toast("Copy was blocked. Select the text and copy it manually.", "warn");
  };
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line py-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center border border-ink"><Icon name={icon} size={18} /></span>
      <div className="min-w-0 flex-1">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{label}</p>
        <p className="break-all font-semibold">{ph ? <span className="border border-dashed border-strong px-1 font-mono text-sm text-muted">{value}</span> : value}</p>
      </div>
      <div className="flex gap-2">
        {href && !ph ? <Btn as="a" size="sm" variant="ghost" href={href} target="_blank" rel="noopener noreferrer" iconRight="ArrowUpRight">Open</Btn> : null}
        <Btn size="sm" variant="secondary" icon={done ? "Check" : "Copy"} onClick={copy} aria-label={"Copy " + label}>{done ? "Copied" : "Copy"}</Btn>
      </div>
    </li>
  );
}

const TYPES = ["Internship", "Project", "Something else"];
export function ContactPage() {
  const { toast } = useApp();
  const empty = { name: "", email: "", org: "", type: "Internship", msg: "" };
  const [f, setF] = useState(empty);
  const [touched, setTouched] = useState({});
  const [state, setState] = useState("idle");
  const first = useRef(null);
  const err = useMemo(() => {
    const e = {};
    if (f.name.trim().length < 2) e.name = "Enter your name (at least 2 characters).";
    if (!f.email.trim()) e.email = "Enter your email so I can reply.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "That doesn't look like an email address. Try name@company.com.";
    if (f.msg.trim().length < 20) e.msg = "Write at least 20 characters so I know what you need (" + f.msg.trim().length + "/20).";
    else if (f.msg.length > 500) e.msg = "Keep the message to 500 characters or fewer.";
    return e;
  }, [f]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));
  const submit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, msg: true });
    const k = Object.keys(err)[0];
    if (k) { toast("Fix the highlighted fields first.", "warn"); const el = document.getElementById("f-" + k); if (el) el.focus(); return; }
    setState("sending");
    setTimeout(() => setState("sent"), 700);
  };
  const summary = "Subject: " + f.type + " inquiry\nFrom: " + f.name + " <" + f.email + ">" + (f.org ? "\nOrganisation: " + f.org : "") + "\n\n" + f.msg;
  const fieldCls = "w-full border border-strong bg-paper px-3 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent aria-[invalid=true]:border-bad";
  const E = ({ k }) => <p id={"e-" + k} className="mt-1 min-h-[20px] text-xs font-semibold text-bad" role={touched[k] && err[k] ? "alert" : undefined}>{touched[k] && err[k] ? err[k] : ""}</p>;
  return (
    <>
      <Shell>
        <PageHead n={6} crumbs={[{ label: "Home", to: "home" }, { label: "Contact" }]} title="Let's talk about an internship." lede="Copy my details in one click, or write to me here. The form checks your input as you type." />
        <section className="grid gap-12 py-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Eyebrow className="mb-2">Direct</Eyebrow>
            <Box>
              <ul className="border-t border-ink">
                <ContactRow icon="Mail" label="Email" value={CONFIG.email} href={"mailto:" + CONFIG.email} />
                <ContactRow icon="Phone" label="Phone" value={CONFIG.phone} />
                <ContactRow icon="Github" label="GitHub" value={CONFIG.github} href={CONFIG.github} />
                <ContactRow icon="Linkedin" label="LinkedIn" value={CONFIG.linkedin} href={CONFIG.linkedin} />
                <ContactRow icon="MapPin" label="Location" value={CONFIG.location} />
              </ul>
            </Box>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted"><Icon name="Clock" size={16} />My local time is <Clock /></p>
          </div>

          <Box>
            <div className="border border-ink p-5 md:p-8">
              {state === "sent" ? (
                <div className="page-in" role="status">
                  <span className="grid h-12 w-12 place-items-center bg-ok text-paper"><Icon name="Check" size={24} /></span>
                  <h2 className="mt-4 text-2xl font-bold">Message ready, {f.name.split(" ")[0]}.</h2>
                  <p className="mt-2 text-muted">This is a prototype, so nothing was transmitted. Copy the message below and send it to the email address on this page.</p>
                  <pre className="mt-4 overflow-x-auto whitespace-pre-wrap border border-line bg-paper2 p-3 font-mono text-xs">{summary}</pre>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Btn icon="Copy" onClick={async () => { const ok = await copyText(summary); toast(ok ? "Message copied to clipboard" : "Copy was blocked. Select the text to copy it.", ok ? "ok" : "warn"); }}>Copy message</Btn>
                    <Btn variant="secondary" onClick={() => { setF(empty); setTouched({}); setState("idle"); }}>Write another</Btn>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <h2 className="text-2xl font-bold">Internship or project inquiry</h2>
                  <div className="mt-6 grid gap-x-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="f-name" className="mb-1 block text-sm font-semibold">Your name</label>
                      <input id="f-name" ref={first} value={f.name} onChange={set("name")} onBlur={blur("name")} aria-invalid={!!(touched.name && err.name)} aria-describedby="e-name" autoComplete="name" className={cx(fieldCls, "h-11")} />
                      <E k="name" />
                    </div>
                    <div>
                      <label htmlFor="f-email" className="mb-1 block text-sm font-semibold">Email</label>
                      <input id="f-email" type="email" value={f.email} onChange={set("email")} onBlur={blur("email")} aria-invalid={!!(touched.email && err.email)} aria-describedby="e-email" autoComplete="email" className={cx(fieldCls, "h-11")} />
                      <E k="email" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="f-org" className="mb-1 block text-sm font-semibold">Organisation <span className="font-normal text-muted">(optional)</span></label>
                    <input id="f-org" value={f.org} onChange={set("org")} autoComplete="organization" className={cx(fieldCls, "h-11")} />
                  </div>
                  <fieldset className="mt-5">
                    <legend className="mb-1 text-sm font-semibold">What is this about?</legend>
                    <div className="flex flex-wrap gap-2" role="radiogroup">
                      {TYPES.map((t) => (
                        <label key={t} className={cx("inline-flex h-10 cursor-pointer items-center border px-4 text-sm font-semibold transition-colors focus-within:ring-2 focus-within:ring-accent", f.type === t ? "border-ink bg-ink text-paper" : "border-strong hover:bg-paper2")}>
                          <input type="radio" name="type" value={t} checked={f.type === t} onChange={set("type")} className="sr-only" />{t}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <div className="mt-5">
                    <div className="mb-1 flex items-baseline justify-between"><label htmlFor="f-msg" className="text-sm font-semibold">Message</label><span className={cx("tnum font-mono text-xs", f.msg.length > 500 ? "text-bad" : "text-muted")}>{f.msg.length}/500</span></div>
                    <textarea id="f-msg" rows={5} value={f.msg} onChange={set("msg")} onBlur={blur("msg")} aria-invalid={!!(touched.msg && err.msg)} aria-describedby="e-msg" className={cx(fieldCls, "py-2")} />
                    <E k="msg" />
                  </div>
                  <Btn type="submit" size="lg" className="mt-2 w-full sm:w-auto" icon={state === "sending" ? undefined : "Send"} disabled={state === "sending"}>{state === "sending" ? "Preparing…" : "Send inquiry"}</Btn>
                </form>
              )}
            </div>
          </Box>
        </section>
      </Shell>
      <Shell><PageNav current="contact" /></Shell>
    </>
  );
}
