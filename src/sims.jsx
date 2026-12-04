import React, { useState, useEffect, useRef, useMemo } from "react";
import { Icon, Btn, Chip, Box, cx, Eyebrow } from "./ui.jsx";
import { STORY } from "./data.js";
import { IMAGES } from "./images.js";


const rm = (c) => "RM" + (c / 100).toFixed(2);

/* =============== 1. Student Canteen Spending Tracker =============== */
export function CanteenSim() {
  const BUDGET = 3000;
  const [items, setItems] = useState([
    { id: 1, name: "Nasi lemak", c: 450 },
    { id: 2, name: "Teh tarik", c: 200 },
    { id: 3, name: "Mee goreng", c: 550 },
  ]);
  const [screen, setScreen] = useState({ name: "main" });
  const [log, setLog] = useState(["MainActivity.onCreate()"]);
  const [form, setForm] = useState({ name: "", amount: "" });
  const [touched, setTouched] = useState({});
  const [confirmOver, setConfirmOver] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);
  const nextId = useRef(4);

  const spent = items.reduce((s, i) => s + i.c, 0);
  const pct = Math.min(100, Math.round((spent / BUDGET) * 100));
  const state = spent > BUDGET ? "over" : spent >= BUDGET * 0.8 ? "near" : "ok";
  const stateText = { ok: "Within budget", near: "Close to the limit", over: "Over budget" }[state];
  const push = (l) => setLog((x) => [...x.slice(-5), l]);

  const errors = useMemo(() => {
    const e = {};
    const n = form.name.trim();
    if (!n) e.name = "Enter what you bought.";
    else if (n.length > 24) e.name = "Keep the name to 24 characters or fewer.";
    if (!form.amount.trim()) e.amount = "Enter the price in RM.";
    else if (!/^\d+(\.\d{1,2})?$/.test(form.amount.trim())) e.amount = "Use a number such as 4.50 (at most 2 decimals).";
    else if (parseFloat(form.amount) <= 0) e.amount = "The price must be more than RM0.00.";
    else if (parseFloat(form.amount) > 30) e.amount = "A single purchase can't exceed the RM30 budget.";
    return e;
  }, [form]);

  const openAdd = () => {
    setForm({ name: "", amount: "" });
    setTouched({});
    setConfirmOver(false);
    push("startActivity(Intent(Main → AddPurchaseActivity))");
    setScreen({ name: "add" });
  };
  const openDetail = (it) => {
    setConfirmDel(false);
    push('putExtra("id", ' + it.id + ") → PurchaseDetailActivity");
    setScreen({ name: "detail", id: it.id });
  };
  const back = (why) => {
    push(why || "finish() → MainActivity");
    setScreen({ name: "main" });
  };
  const save = (e) => {
    e.preventDefault();
    setTouched({ name: true, amount: true });
    if (Object.keys(errors).length) return;
    const c = Math.round(parseFloat(form.amount) * 100);
    if (spent + c > BUDGET && !confirmOver) { setConfirmOver(true); return; }
    const it = { id: nextId.current++, name: form.name.trim(), c };
    setItems((x) => [it, ...x]);
    push('setResult(RESULT_OK, name="' + it.name + '") → finish()');
    setScreen({ name: "main" });
  };
  const del = (id) => {
    if (!confirmDel) { setConfirmDel(true); return; }
    setItems((x) => x.filter((i) => i.id !== id));
    back("setResult(RESULT_DELETED) → finish()");
  };
  const cur = screen.name === "detail" ? items.find((i) => i.id === screen.id) : null;
  const barColor = state === "over" ? "bg-bad" : state === "near" ? "bg-warn" : "bg-ok";

  return (
    <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
      <Box>
        <div className="mx-auto flex h-[600px] w-full max-w-[340px] flex-col overflow-hidden rounded-[28px] border-2 border-ink bg-paper" aria-label="Android app simulator">
          <div className="flex h-7 items-center justify-between bg-ink px-5 font-mono text-[10px] text-paper"><span>Canteen Tracker</span><span>RM30 / day</span></div>
          <div className="flex h-12 items-center gap-2 border-b border-line px-3">
            {screen.name !== "main" ? (
              <button type="button" aria-label="Back" onClick={() => back()} className="grid h-8 w-8 place-items-center rounded-full hover:bg-paper2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"><Icon name="ArrowLeft" size={18} /></button>
            ) : null}
            <h3 className="text-[15px] font-bold tracking-normal">{screen.name === "main" ? "Today's spending" : screen.name === "add" ? "Add purchase" : "Purchase detail"}</h3>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {screen.name === "main" && (
              <>
                <Box className="mb-4">
                  <div className="border border-ink p-3">
                    <div className="flex items-baseline justify-between">
                      <span className="tnum font-mono text-2xl font-bold">{rm(spent)}</span>
                      <span className="tnum font-mono text-xs text-muted">of {rm(BUDGET)}</span>
                    </div>
                    <div className="mt-2 h-3 w-full border border-ink bg-paper2" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Budget used">
                      <div className={cx("h-full transition-all duration-300", barColor)} style={{ width: pct + "%" }} />
                    </div>
                    <p className={cx("mt-2 flex items-center gap-1 text-xs font-semibold", state === "over" ? "text-bad" : state === "near" ? "text-warn" : "text-ok")}>
                      <Icon name={state === "ok" ? "CircleCheck" : "TriangleAlert"} size={14} />
                      {stateText}
                      {state === "over" ? " by " + rm(spent - BUDGET) : " · " + rm(BUDGET - spent) + " left"}
                    </p>
                  </div>
                </Box>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted">Sample purchases (ListView)</p>
                {items.length === 0 ? (
                  <div className="border border-dashed border-strong p-4 text-center text-sm text-muted">No purchases yet. Tap "Add purchase" to log your first one.</div>
                ) : (
                  <ul className="border-t border-line">
                    {items.map((it) => (
                      <li key={it.id}>
                        <button type="button" onClick={() => openDetail(it)} className="flex w-full items-center justify-between border-b border-line px-1 py-3 text-left hover:bg-paper2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent">
                          <span className="text-sm font-semibold">{it.name}</span>
                          <span className="tnum flex items-center gap-1 font-mono text-sm">{rm(it.c)}<Icon name="ChevronRight" size={14} /></span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}

            {screen.name === "add" && (
              <form onSubmit={save} noValidate className="flex flex-col gap-4">
                <div>
                  <label htmlFor="c-name" className="mb-1 block text-xs font-semibold">Item</label>
                  <input id="c-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} onBlur={() => setTouched((t) => ({ ...t, name: true }))} aria-invalid={!!(touched.name && errors.name)} aria-describedby="c-name-e" placeholder="e.g. Roti canai" className="h-10 w-full border border-strong bg-paper px-3 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent aria-[invalid=true]:border-bad" />
                  <p id="c-name-e" className="mt-1 min-h-[16px] text-xs text-bad">{touched.name ? errors.name : ""}</p>
                </div>
                <div>
                  <label htmlFor="c-amt" className="mb-1 block text-xs font-semibold">Price (RM)</label>
                  <input id="c-amt" inputMode="decimal" value={form.amount} onChange={(e) => { setConfirmOver(false); setForm({ ...form, amount: e.target.value }); }} onBlur={() => setTouched((t) => ({ ...t, amount: true }))} aria-invalid={!!(touched.amount && errors.amount)} aria-describedby="c-amt-e" placeholder="0.00" className="tnum h-10 w-full border border-strong bg-paper px-3 font-mono text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent aria-[invalid=true]:border-bad" />
                  <p id="c-amt-e" className="mt-1 min-h-[16px] text-xs text-bad">{touched.amount ? errors.amount : ""}</p>
                </div>
                {confirmOver ? (
                  <div role="alert" className="border border-warn p-3 text-xs">
                    <p className="mb-2 flex items-center gap-1 font-semibold text-warn"><Icon name="TriangleAlert" size={14} />This puts you over budget.</p>
                    <p className="mb-3 text-muted">You will be {rm(spent + Math.round(parseFloat(form.amount || "0") * 100) - BUDGET)} over the RM30 limit.</p>
                    <div className="flex gap-2"><Btn size="sm" type="submit">Save anyway</Btn><Btn size="sm" variant="secondary" type="button" onClick={() => setConfirmOver(false)}>Edit price</Btn></div>
                  </div>
                ) : (
                  <Btn type="submit" className="w-full">Save purchase</Btn>
                )}
              </form>
            )}

            {screen.name === "detail" && cur && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Item</p>
                <p className="mb-4 text-xl font-bold">{cur.name}</p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Price</p>
                <p className="tnum mb-4 font-mono text-xl">{rm(cur.c)}</p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Share of daily budget</p>
                <p className="tnum mb-6 font-mono text-xl">{Math.round((cur.c / BUDGET) * 100)}%</p>
                <Btn variant="secondary" className={cx("w-full", confirmDel && "border-bad bg-bad text-paper")} icon="Trash2" onClick={() => del(cur.id)}>
                  {confirmDel ? "Tap again to delete" : "Delete purchase"}
                </Btn>
                {confirmDel ? <button type="button" onClick={() => setConfirmDel(false)} className="mt-2 w-full text-center text-xs underline underline-offset-4">Keep it</button> : null}
              </div>
            )}
          </div>

          {screen.name === "main" ? (
            <div className="border-t border-line p-3"><Btn className="w-full" icon="Plus" onClick={openAdd}>Add purchase</Btn></div>
          ) : null}
        </div>
      </Box>

      <div className="flex flex-col gap-6">
        <div>
          <Eyebrow className="mb-2">What you are looking at</Eyebrow>
          <h3 className="mb-2 text-xl font-bold">The three-activity flow, running in the browser</h3>
          <p className="max-w-[60ch] text-muted">This reproduces the app's structure: one list screen, one entry screen and one detail screen, joined by explicit Intents. The three purchases are sample data. Add a purchase that pushes you past RM30 to see the budget guard.</p>
        </div>
        <Box>
          <div className="border border-ink bg-paper2 p-4">
            <p className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted"><Icon name="Terminal" size={14} />Intent log</p>
            <ol className="flex flex-col gap-1 font-mono text-xs" aria-live="polite">
              {log.map((l, i) => (
                <li key={i + l} className={cx("break-words", i === log.length - 1 ? "text-ink" : "text-muted")}>{i === log.length - 1 ? "> " : "  "}{l}</li>
              ))}
            </ol>
          </div>
        </Box>
        <dl className="grid gap-4 border-t border-ink pt-4 sm:grid-cols-3">
          {[["Direct manipulation", "Tap, add and delete the objects themselves."], ["Form fill-in", "Inline validation on name and price."], ["Error prevention", "Over-budget saves need a second, explicit step."]].map(([a, b]) => (
            <div key={a}><dt className="font-mono text-[11px] uppercase tracking-wider text-accent">{a}</dt><dd className="mt-1 text-sm text-muted">{b}</dd></div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/* =============== 2. Socratic Code Mentor =============== */
const OPS = ["<=", "<", "=="];
const HINTS = [
  "Look at the loop condition. How many elements does the array hold, and what is the range of valid indexes?",
  "Indexes start at 0. For five elements, what is the largest index you can safely read?",
  "Compare that largest index with the value 5 in the condition. Which comparison would stop the loop at the right moment?",
];
export function MentorSim() {
  const [op, setOp] = useState("<=");
  const [msgs, setMsgs] = useState([{ from: "mentor", text: "I've read your code. Before we run it: what value do you expect sum to have when the loop finishes?" }]);
  const [t, setT] = useState({ runs: 0, hints: 0, asks: 0, edits: 0 });
  const [out, setOut] = useState(null);
  const box = useRef(null);
  const say = (from, text) => setMsgs((m) => [...m, { from, text }]);
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight; }, [msgs]);

  const run = () => {
    setT((x) => ({ ...x, runs: x.runs + 1 }));
    if (op === "<") {
      setOut({ ok: true, text: "sum = 30" });
      say("mentor", "That matches the value you predicted. In your own words, why did the earlier version read past the end of the array?");
    } else if (op === "==") {
      setOut({ ok: false, text: "sum = 0" });
      say("mentor", "The loop body never ran. What is the value of i at the start, and is i == 5 true then?");
    } else {
      setOut({ ok: false, text: "sum = 32771   (varies per run: a[5] is outside the array)" });
      say("mentor", "That differs from what you predicted. On the last pass, what value does i hold, and what does a[i] refer to?");
    }
  };
  const hint = () => {
    if (t.hints >= HINTS.length) { say("mentor", "You have used all three hints. Try changing the condition and run it again; I'll ask about what you see."); return; }
    say("student", "Can I have a hint?");
    say("mentor", "Hint " + (t.hints + 1) + " of 3: " + HINTS[t.hints]);
    setT((x) => ({ ...x, hints: x.hints + 1 }));
  };
  const ask = () => {
    say("student", "Just give me the answer.");
    say("mentor", "I won't hand over the fix, but I can narrow it down. Which line would you suspect, and why?");
    setT((x) => ({ ...x, asks: x.asks + 1 }));
  };
  const pick = (o) => {
    if (o === op) return;
    setOp(o);
    setOut(null);
    setT((x) => ({ ...x, edits: x.edits + 1 }));
    say("student", "Changed the condition to i " + o + " 5.");
  };
  const reset = () => {
    setOp("<=");
    setOut(null);
    setT({ runs: 0, hints: 0, asks: 0, edits: 0 });
    setMsgs([{ from: "mentor", text: "I've read your code. Before we run it: what value do you expect sum to have when the loop finishes?" }]);
  };
  const level = t.asks === 0 && t.hints === 0 ? "Independent" : t.hints <= 1 && t.asks <= 1 ? "Guided" : "Heavily assisted";

  const code = [
    ["", "#include <iostream>"],
    ["", "int main() {"],
    ["", "  int a[5] = {2, 4, 6, 8, 10};"],
    ["", "  int sum = 0;"],
    ["loop", ""],
    ["", "    sum += a[i];"],
    ["", "  }"],
    ["", "  std::cout << sum;"],
    ["", "}"],
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="flex flex-col gap-4">
        <div className="border border-ink bg-paper2 p-3 text-xs text-muted">
          <Icon name="Info" size={14} className="mr-1 inline" />
          A scripted simulation of the workflow. The real app sends your code to Gemini; here the mentor's replies and the run output are pre-written.
        </div>
        <Box>
          <div className="border border-ink bg-paper">
            <div className="flex items-center justify-between border-b border-ink px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-muted"><span>main.cpp</span><span>C++ · g++</span></div>
            <pre className="overflow-x-auto p-3 font-mono text-[13px] leading-7">
              {code.map(([k, line], i) => (
                <div key={i} className="flex gap-3">
                  <span className="tnum w-4 select-none text-right text-muted">{i + 1}</span>
                  {k === "loop" ? (
                    <span className="whitespace-pre">
                      {"  for (int i = 0; i "}
                      <span className="inline-flex gap-0.5 align-middle" role="radiogroup" aria-label="Loop comparison operator">
                        {OPS.map((o) => (
                          <button key={o} type="button" role="radio" aria-checked={op === o} onClick={() => pick(o)} className={cx("h-6 border px-1.5 font-mono text-[13px] leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent", op === o ? "border-accent bg-accent text-onaccent" : "border-strong bg-paper text-ink hover:bg-paper2")}>{o}</button>
                        ))}
                      </span>
                      {" 5; i++) {"}
                    </span>
                  ) : (
                    <span className="whitespace-pre">{line}</span>
                  )}
                </div>
              ))}
            </pre>
            <div className="flex flex-wrap items-center gap-2 border-t border-ink p-3">
              <Btn size="sm" icon="Play" onClick={run}>Run in sandbox</Btn>
              <Btn size="sm" variant="ghost" icon="RotateCcw" onClick={reset}>Reset</Btn>
            </div>
            <div className="min-h-[72px] border-t border-line bg-paper2 p-3 font-mono text-xs" aria-live="polite">
              {out ? (
                <>
                  <p className="text-muted">$ g++ main.cpp -o main &amp;&amp; ./main</p>
                  <p className={cx("mt-1 flex items-center gap-1 font-semibold", out.ok ? "text-ok" : "text-bad")}><Icon name={out.ok ? "CircleCheck" : "TriangleAlert"} size={14} />{out.text}</p>
                </>
              ) : (
                <p className="text-muted">Output appears here after you run the code.</p>
              )}
            </div>
          </div>
        </Box>
      </div>

      <div className="flex flex-col gap-4">
        <Box>
          <div className="flex h-[360px] flex-col border border-ink">
            <div className="border-b border-ink px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-muted">Mentor chat</div>
            <div ref={box} className="flex-1 space-y-3 overflow-y-auto p-3" aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i} className={cx("max-w-[88%] border p-2 text-sm", m.from === "mentor" ? "border-ink bg-paper" : "ml-auto border-accent bg-soft")}>
                  <p className="mb-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">{m.from === "mentor" ? "Mentor" : "You"}</p>
                  {m.text}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 border-t border-ink p-3">
              <Btn size="sm" variant="secondary" onClick={hint} disabled={false}>Ask for a hint ({Math.min(t.hints, 3)}/3)</Btn>
              <Btn size="sm" variant="ghost" onClick={ask}>Just give me the answer</Btn>
            </div>
          </div>
        </Box>
        <Box>
          <div className="border border-ink p-3">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-muted">Integrity telemetry (illustrative)</p>
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[["Runs", t.runs], ["Hints", t.hints], ["Answer requests deflected", t.asks], ["Code edits", t.edits]].map(([k, v]) => (
                <div key={k}><dt className="text-[11px] leading-tight text-muted">{k}</dt><dd className="tnum font-mono text-2xl font-bold">{v}</dd></div>
              ))}
            </dl>
            <p className="mt-3 border-t border-line pt-3 text-sm"><span className="font-mono text-[11px] uppercase tracking-wider text-muted">Assistance level </span><strong>{level}</strong></p>
          </div>
        </Box>
      </div>
    </div>
  );
}

/* =============== 3. Columnar Transposition =============== */
function getKeyOrder(key) {
  const cleanKey = (key || "KEY").toUpperCase().replace(/[^A-Z0-9]/g, "") || "KEY";
  const indexed = cleanKey.split("").map((ch, idx) => ({ ch, idx }));
  const sorted = [...indexed].sort((a, b) =>
    a.ch === b.ch ? a.idx - b.idx : a.ch.localeCompare(b.ch)
  );
  const order = Array(cleanKey.length).fill(0);
  sorted.forEach((item, rank) => {
    order[item.idx] = rank + 1;
  });
  return { cleanKey, order };
}

export function CipherSim() {
  const [mode, setMode] = useState("encrypt");
  const [text, setText] = useState("WE ARE DISCOVERED FLEE AT ONCE");
  const [keyword, setKeyword] = useState("ZEBRAS");
  const [activeRank, setActiveRank] = useState(null);

  const { cleanKey, order, grid, numCols, numRows, resultText } = useMemo(() => {
    const { cleanKey, order } = getKeyOrder(keyword);
    const numCols = cleanKey.length;
    const cleanInput = text.replace(/\s+/g, "").toUpperCase();

    if (!cleanInput) {
      return { cleanKey, order, grid: [], numCols, numRows: 0, resultText: "" };
    }

    const numRows = Math.ceil(cleanInput.length / numCols);
    const grid = Array.from({ length: numRows }, () => Array(numCols).fill(""));

    if (mode === "encrypt") {
      let idx = 0;
      for (let r = 0; r < numRows; r++) {
        for (let c = 0; c < numCols; c++) {
          if (idx < cleanInput.length) {
            grid[r][c] = cleanInput[idx++];
          }
        }
      }
      const parts = [];
      for (let rank = 1; rank <= numCols; rank++) {
        const colIdx = order.indexOf(rank);
        for (let r = 0; r < numRows; r++) {
          if (grid[r][colIdx]) parts.push(grid[r][colIdx]);
        }
      }
      return { cleanKey, order, grid, numCols, numRows, resultText: parts.join("") };
    } else {
      const len = cleanInput.length;
      const baseLen = Math.floor(len / numCols);
      const extra = len % numCols;
      const colLengths = Array(numCols).fill(baseLen);
      for (let c = 0; c < extra; c++) colLengths[c] += 1;

      let cursor = 0;
      for (let rank = 1; rank <= numCols; rank++) {
        const colIdx = order.indexOf(rank);
        const colLen = colLengths[colIdx];
        const slice = cleanInput.slice(cursor, cursor + colLen);
        cursor += colLen;
        for (let r = 0; r < slice.length; r++) {
          grid[r][colIdx] = slice[r];
        }
      }
      const recovered = [];
      for (let r = 0; r < numRows; r++) {
        for (let c = 0; c < numCols; c++) {
          if (grid[r][c]) recovered.push(grid[r][c]);
        }
      }
      return { cleanKey, order, grid, numCols, numRows, resultText: recovered.join("") };
    }
  }, [mode, text, keyword]);

  const resetDemo = () => {
    setMode("encrypt");
    setText("WE ARE DISCOVERED FLEE AT ONCE");
    setKeyword("ZEBRAS");
    setActiveRank(null);
  };

  return (
    <div className="border border-ink bg-paper p-5 md:p-6">
      <div className="border border-ink/30 bg-black/[0.02] px-4 py-2.5 text-xs text-ink/80 mb-6">
        Interactive implementation of my Python Columnar Transposition Cipher (P-05). Enter plaintext and a keyword to inspect the matrix and column rank read-order.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left 2 columns: Transposition Matrix */}
        <div className="lg:col-span-2 overflow-x-auto">
          <div className="text-[11px] font-mono uppercase tracking-wider text-ink/60 mb-2">
            Transposition Grid ({numRows} × {numCols}) — Click a column header to trace read order
          </div>

          <table className="w-full border-collapse border border-ink text-center font-mono">
            <thead>
              <tr className="bg-black/[0.03] border-b border-ink">
                <th className="border-r border-ink/30 px-2 py-2 text-[11px] text-ink/60 w-16">
                  KEY
                </th>
                {cleanKey.split("").map((ch, idx) => {
                  const rank = order[idx];
                  const isSelected = activeRank === rank;
                  return (
                    <th
                      key={idx}
                      onClick={() => setActiveRank(isSelected ? null : rank)}
                      className={`border-r border-ink/30 px-3 py-2 cursor-pointer transition-colors ${
                        isSelected ? "bg-blue-600 text-white" : "hover:bg-black/5"
                      }`}
                    >
                      <div className="text-sm font-bold">{ch}</div>
                      <div className={`text-[10px] ${isSelected ? "text-blue-100" : "text-ink/50"}`}>
                        #{rank}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {grid.length === 0 ? (
                <tr>
                  <td colSpan={numCols + 1} className="py-8 text-xs text-ink/50">
                    Type a message on the right to populate the grid.
                  </td>
                </tr>
              ) : (
                grid.map((row, rIdx) => (
                  <tr key={rIdx} className="border-b border-ink/20">
                    <td className="border-r border-ink/30 px-2 py-2.5 text-[11px] text-ink/50 bg-black/[0.01]">
                      R{rIdx + 1}
                    </td>
                    {row.map((cell, cIdx) => {
                      const rank = order[cIdx];
                      const isHighlighted = activeRank === rank;
                      return (
                        <td
                          key={cIdx}
                          className={`border-r border-ink/20 py-2.5 text-sm font-semibold transition-colors ${
                            isHighlighted
                              ? "bg-blue-600 text-white"
                              : cell
                              ? "bg-white text-ink"
                              : "bg-black/[0.03] text-ink/25"
                          }`}
                        >
                          {cell || "·"}
                        </td>
                      );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* Output Box */}
          <div className="mt-4 border border-ink p-3.5 bg-white">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-ink/60">
                {mode === "encrypt" ? "Ciphertext Output" : "Recovered Plaintext"}
              </span>
              <span className="text-[11px] font-mono text-ink/50">
                {resultText.length} chars
              </span>
            </div>
            <div className="font-mono text-sm font-bold break-all tracking-wider text-blue-700">
              {resultText || "—"}
            </div>
          </div>
        </div>

        {/* Right column: Controls */}
        <div className="space-y-4">
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-ink/70 mb-1.5">
              Mode
            </label>
            <div className="grid grid-cols-2 border border-ink">
              <button
                type="button"
                onClick={() => {
                  if (mode !== "encrypt") {
                    setMode("encrypt");
                    setText(resultText || "WE ARE DISCOVERED FLEE AT ONCE");
                  }
                }}
                className={`py-2 text-xs font-medium cursor-pointer ${
                  mode === "encrypt" ? "bg-ink text-paper" : "bg-white text-ink hover:bg-black/5"
                }`}
              >
                Encrypt
              </button>
              <button
                type="button"
                onClick={() => {
                  if (mode !== "decrypt") {
                    setMode("decrypt");
                    setText(resultText || "EVLNACDTESEAROFODEECWIREE");
                  }
                }}
                className={`py-2 text-xs font-medium cursor-pointer border-l border-ink ${
                  mode === "decrypt" ? "bg-ink text-paper" : "bg-white text-ink hover:bg-black/5"
                }`}
              >
                Decrypt
              </button>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-ink/70 mb-1.5">
              Keyword (Sets Column Order)
            </label>
            <input
              type="text"
              maxLength={10}
              value={keyword}
              onChange={(e) => {
                setKeyword(e.target.value);
                setActiveRank(null);
              }}
              placeholder="e.g. ZEBRAS"
              className="w-full border border-ink bg-white px-3 py-2 font-mono text-sm uppercase focus:outline-none focus:ring-1 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-ink/70 mb-1.5">
              {mode === "encrypt" ? "Plaintext Message" : "Ciphertext Input"}
            </label>
            <textarea
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text..."
              className="w-full border border-ink bg-white px-3 py-2 font-mono text-xs uppercase focus:outline-none focus:ring-1 focus:ring-blue-600"
            />
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={resetDemo}
              className="border border-ink bg-white px-3.5 py-2 text-xs font-medium hover:bg-black/5 cursor-pointer"
            >
              Reset to example
            </button>
            <button
              type="button"
              onClick={() => {
                setText("");
                setActiveRank(null);
              }}
              className="text-xs text-ink/70 hover:text-ink underline cursor-pointer"
            >
              Clear text
            </button>
          </div>

          <hr className="border-ink/20" />

          <p className="text-xs text-ink/70 leading-relaxed">
            <strong>How it works:</strong> Plaintext fills rows left-to-right under the keyword. Columns are then read out in alphabetical rank order (#1 to #{numCols}) to form the ciphertext.
          </p>
        </div>
      </div>
    </div>
  );
}

/* =============== 4. Ad storyboard =============== */
export function StorySim() {
  const [p, setP] = useState(0);
  const [playing, setPlaying] = useState(false);
  const idx = Math.min(STORY.length - 1, Math.floor((p / 100) * STORY.length));
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setP((x) => {
        if (x >= 100) { setPlaying(false); return 100; }
        return Math.min(100, x + 1);
      });
    }, 80);
    return () => clearInterval(id);
  }, [playing]);
  const jump = (i) => { setPlaying(false); setP(Math.round((i / STORY.length) * 100) + 1); };
  const cur = STORY[idx];
  const frameImg = IMAGES["story-" + (idx + 1)] || null; /* set in src/images.js */
  return (
    <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
      <div>
        <Box>
          <div className={cx("relative mx-auto aspect-[9/16] w-full max-w-[260px] overflow-hidden border-2 border-ink bg-paper2", !frameImg && "p-4")}>
            {frameImg ? (
              <>
                <img src={frameImg} alt={cur.t + " frame"} draggable={false} className="h-full w-full object-cover" />
                <span className="absolute left-0 top-0 bg-ink px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-paper">Frame {idx + 1} / {STORY.length}</span>
                <p className="absolute inset-x-0 bottom-0 bg-ink px-3 py-2 text-lg font-extrabold leading-tight text-paper">{cur.t}</p>
              </>
            ) : (
            <div className="flex h-full flex-col justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">Frame {idx + 1} / {STORY.length}</span>
              <div className="grid place-items-center"><span className="grid h-20 w-20 place-items-center border-2 border-ink bg-paper"><Icon name={cur.icon} size={36} /></span></div>
              <div>
                <p className="text-xl font-extrabold leading-tight">{cur.t}</p>
                <div className="mt-2 h-2 w-4/5 bg-line-strong" style={{ background: "var(--line-strong)" }} /><div className="mt-1 h-2 w-3/5" style={{ background: "var(--line-strong)" }} />
              </div>
            </div>
            )}
          </div>
        </Box>
        <div className="mx-auto mt-4 flex max-w-[260px] items-center gap-3">
          <Btn size="sm" icon={playing ? "Pause" : "Play"} aria-label={playing ? "Pause storyboard" : "Play storyboard"} onClick={() => { if (p >= 100) setP(0); setPlaying((x) => !x); }}>{playing ? "Pause" : "Play"}</Btn>
          <input type="range" min="0" max="100" value={p} aria-label="Storyboard position" onChange={(e) => { setPlaying(false); setP(+e.target.value); }} className="h-8 flex-1" />
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <div className="border border-ink bg-paper2 p-3 text-xs text-muted"><Icon name="Info" size={14} className="mr-1 inline" />A storyboard of the structure used for short-form product ads. Frames are schematic; the finished clips are generated with Kling AI and Google Flow.</div>
        <ol className="grid grid-cols-5 gap-2" aria-label="Frames">
          {STORY.map((s, i) => (
            <li key={s.t}>
              <button type="button" onClick={() => jump(i)} aria-current={i === idx ? "step" : undefined} className={cx("relative flex aspect-[9/14] w-full overflow-hidden flex-col items-center justify-center gap-1 border p-1 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent", i === idx ? "border-accent bg-accent text-onaccent" : "border-ink bg-paper hover:bg-paper2")}>
                {IMAGES["story-" + (i + 1)] ? (
                  <>
                    <img src={IMAGES["story-" + (i + 1)]} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
                    <span className="absolute inset-x-0 bottom-0 bg-ink py-1 text-[10px] font-semibold leading-tight text-paper">{s.t}</span>
                    {i === idx ? <span className="pointer-events-none absolute inset-0 border-[3px] border-accent" /> : null}
                  </>
                ) : (
                  <>
                    <Icon name={s.icon} size={18} />
                    <span className="text-[10px] font-semibold leading-tight">{s.t}</span>
                  </>
                )}
              </button>
            </li>
          ))}
        </ol>
        <div className="border-t border-ink pt-4" aria-live="polite">
          <Eyebrow className="mb-1">Frame {idx + 1}: {cur.t}</Eyebrow>
          <p className="mb-3 text-lg font-semibold">{cur.note}</p>
          <p className="text-sm text-muted"><span className="font-mono text-[11px] uppercase tracking-wider">Production step </span>{cur.gen}</p>
        </div>
        <div className="flex flex-wrap gap-2">{["Kling AI", "Google Flow", "Shopee", "TikTok Shop"].map((c) => <Chip key={c}>{c}</Chip>)}</div>
      </div>
    </div>
  );
}

/* =============== Cipher demo (used inside the case study) =============== */
function runCipher(text, key, mode) {
  const k = key.toUpperCase().replace(/[^A-Z]/g, "");
  if (!k) return null;
  const n = k.length;
  const order = [...k].map((ch, i) => ({ ch, i })).sort((a, b) => (a.ch === b.ch ? a.i - b.i : a.ch < b.ch ? -1 : 1)).map((o) => o.i);
  const rank = [];
  order.forEach((col, r) => (rank[col] = r + 1));
  const t = text.toUpperCase().replace(/[^A-Z]/g, "");
  if (!t) return { k, n, rank, rows: [], out: "" };
  const rowsN = Math.ceil(t.length / n);
  const padded = t.padEnd(rowsN * n, "X");
  if (mode === "enc") {
    const rows = Array.from({ length: rowsN }, (_, r) => padded.slice(r * n, r * n + n).split(""));
    const out = order.map((c) => rows.map((r) => r[c]).join("")).join("");
    return { k, n, rank, rows, out };
  }
  const rows = Array.from({ length: rowsN }, () => Array(n).fill(""));
  order.forEach((col, r) => { for (let i = 0; i < rowsN; i++) rows[i][col] = padded[r * rowsN + i]; });
  return { k, n, rank, rows, out: rows.map((r) => r.join("")).join("") };
}
export function CipherDemo() {
  const [mode, setMode] = useState("enc");
  const [key, setKey] = useState("ZEBRAS");
  const [text, setText] = useState("WE ARE DISCOVERED FLEE AT ONCE");
  const res = useMemo(() => runCipher(text, key, mode), [text, key, mode]);
  return (
    <div className="border border-ink p-4">
      <div className="mb-4 flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Mode">
        {[["enc", "Encrypt"], ["dec", "Decrypt"]].map(([v, l]) => (
          <button key={v} type="button" role="radio" aria-checked={mode === v} onClick={() => setMode(v)} className={cx("h-8 border px-3 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent", mode === v ? "border-ink bg-ink text-paper" : "border-strong hover:bg-paper2")}>{l}</button>
        ))}
        <button type="button" onClick={() => { if (res && res.out) { setText(res.out); setMode(mode === "enc" ? "dec" : "enc"); } }} className="h-8 border border-strong px-3 text-xs font-semibold hover:bg-paper2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">Feed the result back in</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-[160px_1fr]">
        <div>
          <label htmlFor="ck" className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-muted">Keyword</label>
          <input id="ck" value={key} onChange={(e) => setKey(e.target.value)} className="h-10 w-full border border-strong bg-paper px-3 font-mono text-sm uppercase focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" />
        </div>
        <div>
          <label htmlFor="ct" className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-muted">{mode === "enc" ? "Plaintext" : "Ciphertext"}</label>
          <input id="ct" value={text} onChange={(e) => setText(e.target.value)} className="h-10 w-full border border-strong bg-paper px-3 font-mono text-sm uppercase focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" />
        </div>
      </div>
      {!res ? (
        <p className="mt-4 text-sm text-bad" role="alert">Enter a keyword with at least one letter.</p>
      ) : (
        <>
          <div className="mt-4 overflow-x-auto">
            <table className="border-collapse font-mono text-sm">
              <thead>
                <tr>{[...res.k].map((c, i) => <th key={i} className="border border-ink bg-paper2 px-2 py-1 text-center">{c}<span className="block text-[10px] font-normal text-muted">{res.rank[i]}</span></th>)}</tr>
              </thead>
              <tbody>{res.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="h-8 w-8 border border-line text-center">{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-muted">{mode === "enc" ? "Ciphertext" : "Recovered text"}</p>
          <p className="break-all font-mono text-lg font-bold tracking-wider" aria-live="polite">{res.out || "—"}</p>
        </>
      )}
    </div>
  );
}
