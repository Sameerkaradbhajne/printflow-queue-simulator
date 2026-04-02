import { useState, useCallback, useRef, useEffect } from "react";
import { useQueue } from "./hooks/useQueue";
import "./index.css";

/* ===== FILLED SVG ICONS (modern, colorful, AI-like) ===== */
const I = {
  printer: (c = "currentColor") => <svg viewBox="0 0 24 24" style={{ stroke: c }}><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>,
  file: (c = "currentColor") => <svg viewBox="0 0 24 24" style={{ stroke: c }}><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
  grid: (c = "currentColor") => <svg viewBox="0 0 24 24" style={{ stroke: c }}><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>,
  list: (c = "currentColor") => <svg viewBox="0 0 24 24" style={{ stroke: c }}><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1" fill={c} stroke="none"/><circle cx="4" cy="12" r="1" fill={c} stroke="none"/><circle cx="4" cy="18" r="1" fill={c} stroke="none"/></svg>,
  clock: (c = "currentColor") => <svg viewBox="0 0 24 24" style={{ stroke: c }}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  search: () => <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  home: () => <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>,
  moon: () => <svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>,
  sun: () => <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>,
  trash: () => <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>,
  left: () => <svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  right: () => <svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  zap: (c = "currentColor") => <svg viewBox="0 0 24 24" style={{ stroke: c }}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  info: () => <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
  check: () => <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>,
  vol: () => <svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 010 14.14"/><path d="M15.54 8.46a5 5 0 010 7.07"/></svg>,
  mute: () => <svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>,
  bar: (c = "currentColor") => <svg viewBox="0 0 24 24" style={{ stroke: c }}><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  settings: () => <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
  play: () => <svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3" fill="currentColor" stroke="none"/></svg>,
};

const toastSvg = (t) => t === "ok" ? I.check() : t === "info" ? I.printer() : I.info();

/* ===== Toast ===== */
function useToast() {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);
  const show = useCallback((msg, type = "ok") => {
    const id = ++idRef.current;
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2500);
  }, []);
  return { toasts, show };
}

/* ===== Sound ===== */
function playSound() {
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)();
    const o = c.createOscillator(), g = c.createGain();
    o.connect(g); g.connect(c.destination);
    o.type = "sine"; o.frequency.setValueAtTime(660, c.currentTime);
    o.frequency.exponentialRampToValueAtTime(990, c.currentTime + 0.1);
    g.gain.setValueAtTime(0.2, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.01, c.currentTime + 0.15);
    o.start(c.currentTime); o.stop(c.currentTime + 0.15);
    const o2 = c.createOscillator(), g2 = c.createGain();
    o2.connect(g2); g2.connect(c.destination);
    o2.type = "sine"; o2.frequency.setValueAtTime(880, c.currentTime + 0.18);
    o2.frequency.exponentialRampToValueAtTime(1320, c.currentTime + 0.28);
    g2.gain.setValueAtTime(0.2, c.currentTime + 0.18);
    g2.gain.exponentialRampToValueAtTime(0.01, c.currentTime + 0.35);
    o2.start(c.currentTime + 0.18); o2.stop(c.currentTime + 0.35);
    setTimeout(() => c.close(), 500);
  } catch (_) {}
}

const PRI = ["Low", "Medium", "High"];
const PRI_CLS = { Low: "pill-green", Medium: "pill-amber", High: "pill-red" };

export default function App() {
  const { queue, enqueue, dequeue, isEmpty } = useQueue([]);
  const [input, setInput] = useState("");
  const [curJob, setCurJob] = useState(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(0);
  const [history, setHistory] = useState([]);
  const [dark, setDark] = useState(false);
  const [auto, setAuto] = useState(false);
  const [sound, setSound] = useState(true);
  const [tab, setTab] = useState("dashboard");
  const { toasts, show } = useToast();
  const autoRef = useRef(null);
  const printRef = useRef(null);
  const inputRef = useRef(null);

  const toggleDark = () => { setDark(!dark); document.documentElement.classList.toggle("dark"); };

  const clearAll = () => {
    if (busy) { show("Wait for print to finish!", "err"); return; }
    while (!isEmpty) dequeue();
    setHistory([]); setDone(0);
    show("All data cleared", "info");
  };

  const addJob = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    enqueue({ id: crypto.randomUUID(), name: input.trim(), priority: PRI[Math.floor(Math.random() * 3)], time: new Date().toLocaleTimeString() });
    setInput(""); show(`"${input.trim()}" added to queue`, "ok");
    inputRef.current?.focus();
  };

  const printNext = useCallback(() => {
    if (isEmpty || busy) return;
    const job = dequeue();
    setCurJob(job); setBusy(true);
    if (sound) playSound();
    show(`Printing "${job.name}"`, "info");
    printRef.current = setTimeout(() => {
      setCurJob(null); setBusy(false); setDone(c => c + 1);
      setHistory(h => [{ ...job, at: new Date().toLocaleTimeString() }, ...h]);
      show(`"${job.name}" done!`, "ok");
    }, 3000);
  }, [isEmpty, busy, dequeue, sound, show]);

  useEffect(() => {
    if (auto && !isEmpty && !busy) autoRef.current = setTimeout(printNext, 1500);
    return () => { if (autoRef.current) clearTimeout(autoRef.current); };
  }, [auto, isEmpty, busy, printNext]);

  useEffect(() => () => { clearTimeout(printRef.current); clearTimeout(autoRef.current); }, []);

  useEffect(() => {
    const handler = (e) => {
      if (e.altKey && e.key === "a") { e.preventDefault(); inputRef.current?.focus(); }
      if (e.altKey && e.key === "p") { e.preventDefault(); printNext(); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [printNext]);

  return (
    <div className="app">
      <div className="toasts">
        {toasts.map(t => (
          <div key={t.id} className={`toast toast-${t.type}`}>{toastSvg(t.type)} {t.msg}</div>
        ))}
      </div>

      {/* ===== SIDEBAR ===== */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo"><img src="/images/logo.png" alt="PrintFlow" /></div>
          <span className="brand-title">PrintFlow</span>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">Main</div>
          <button className={`sidebar-link ${tab === "dashboard" ? "active" : ""}`} onClick={() => setTab("dashboard")}>
            {I.grid()} Dashboard
          </button>
          <button className={`sidebar-link ${tab === "logs" ? "active" : ""}`} onClick={() => setTab("logs")}>
            {I.list()} Log Records
          </button>
          <button className={`sidebar-link ${tab === "analytics" ? "active" : ""}`} onClick={() => setTab("analytics")}>
            {I.clock()} Analytics
          </button>
        </div>

        <div className="shortcut-section">
          <div className="sidebar-label">Shortcuts</div>
          <div className="shortcut-row">
            <span>Add Job</span>
            <div className="shortcut-keys"><span className="kbd">Alt</span><span className="kbd">+</span><span className="kbd">A</span></div>
          </div>
          <div className="shortcut-row">
            <span>Print Next</span>
            <div className="shortcut-keys"><span className="kbd">Alt</span><span className="kbd">+</span><span className="kbd">P</span></div>
          </div>
        </div>

        <div className="sidebar-footer">
          <button className="sidebar-btn" onClick={toggleDark}>
            {dark ? I.sun() : I.moon()} Dark Mode
          </button>
          <button className="sidebar-btn clear-btn" onClick={clearAll}>
            {I.trash()} Clear Data
          </button>
        </div>

        <div className="sidebar-user">
          <div className="user-avatar">SK</div>
          <div className="user-info">
            <h4>Sameer Karadbhajne</h4>
            <p>Developer · Admin</p>
          </div>
        </div>
      </aside>

      {/* ===== MAIN ===== */}
      <div className="main">
        <div className="topnav">
          <div className="breadcrumb">
            {I.home()}
            <span>PrintFlow</span>
            <span className="bc-sep">›</span>
            <span className="bc-current">Simulator</span>
          </div>
          <div className="topnav-right">
            <div className="search-box">
              {I.search()}
              <input type="text" placeholder="Search logs..." />
              <span className="search-hint">⌘K</span>
            </div>
            <div className="badge-online"><span className="dot-pulse" /> Online</div>
          </div>
        </div>

        <div className="scroll">
          {/* ===== DASHBOARD ===== */}
          {tab === "dashboard" && (<>
            <div className="stats">
              <div className="stat-card"><div className="stat-num">{queue.length}</div><div className="stat-lbl">In Queue</div></div>
              <div className="stat-card"><div className="stat-num">{busy ? 1 : 0}</div><div className="stat-lbl">Printing</div></div>
              <div className="stat-card"><div className="stat-num">{done}</div><div className="stat-lbl">Completed</div></div>
            </div>

            {/* Currently Printing */}
            <div className="card">
              <div className="card-header">
                {I.printer("#166534")} Current Active Page
                {auto && <span className="auto-pill" style={{ marginLeft: "auto" }}>{I.zap("#fff")} AUTO</span>}
              </div>
              <div className="print-zone">
                {curJob ? (
                  <div className="print-active">
                    <div className="print-job">
                      {I.file("#166534")}
                      <div className="print-job-info"><h3>{curJob.name}</h3><p>Processing output... please wait</p></div>
                      <span className={`print-badge ${PRI_CLS[curJob.priority]}`}>{curJob.priority}</span>
                    </div>
                    <div className="progress-track"><div className="progress-bar" key={curJob.id} /></div>
                  </div>
                ) : (
                  <div className="print-idle">
                    <img className="print-idle-img" src="/images/printer-idle.png" alt="Printer idle" />
                    <span>No page currently visited</span>
                  </div>
                )}
              </div>
            </div>

            {/* Job Input */}
            <div className="card">
              <div className="card-header">{I.file("#166534")} Job Input</div>
              <p className="input-desc">Enter a document name to add to the print queue.</p>
              <form onSubmit={addJob} className="input-row">
                <input ref={inputRef} type="text" className="input-field" placeholder='e.g., "Report.pdf"' value={input} onChange={e => setInput(e.target.value)} />
                <button type="submit" className="btn btn-primary" disabled={!input.trim()}>Add to Queue →</button>
              </form>
            </div>

            {/* Separate Action Buttons */}
            <div className="card">
              <div className="card-header">{I.play()} Actions</div>
              <div className="action-btns">
                <button className="btn-dequeue" onClick={printNext} disabled={isEmpty || busy}>
                  {I.printer("#fff")} {busy ? "⏳ Printing..." : "Print Next (Dequeue)"}
                </button>
                <button className={`btn-auto ${auto ? "active" : ""}`} onClick={() => { setAuto(!auto); show(auto ? "Auto-print OFF" : "Auto-print ON", "info"); }}>
                  {I.zap(auto ? "#fff" : "#166534")} {auto ? "Auto ON" : "Auto-Print"}
                </button>
              </div>
              <div className="action-hint">{I.info()} Dequeuing removes the front job from the FIFO queue.</div>
            </div>

            {/* Grid */}
            <div className="grid-2">
              <div className="card">
                <div className="stack-head"><h3>Print Queue</h3><span className="stack-count">{queue.length}</span></div>
                <div className="tbl-head"><span>IDX</span><span>Document Name</span><span>Priority</span></div>
                {queue.length === 0 ? <div className="tbl-empty">Queue is currently empty</div> : queue.map((j, i) => (
                  <div className="tbl-row" key={j.id}>
                    <span style={{ color: "var(--text-secondary)" }}>{i}</span>
                    <span style={{ fontWeight: 600 }}>{j.name}</span>
                    <span><span className={`pill ${PRI_CLS[j.priority]}`}>{j.priority}</span></span>
                  </div>
                ))}
              </div>
              <div className="card">
                <div className="stack-head"><h3>Completed Jobs</h3><span className="stack-count">{history.length}</span></div>
                <div className="tbl-head"><span>IDX</span><span>Document Name</span><span>Action</span></div>
                {history.length === 0 ? <div className="tbl-empty">Stack is currently empty</div> : history.map((j, i) => (
                  <div className="tbl-row" key={`${j.id}-${i}`}>
                    <span style={{ color: "var(--text-secondary)" }}>{i}</span>
                    <span style={{ fontWeight: 600 }}>{j.name}</span>
                    <span><span className="pill pill-amber">Dequeue</span></span>
                  </div>
                ))}
              </div>
            </div>
          </>)}

          {/* ===== LOGS ===== */}
          {tab === "logs" && (
            <div className="card">
              <div className="card-header">{I.list("#166534")} Print Log Records</div>
              <div className="tbl-head"><span>IDX</span><span>Document</span><span>Completed At</span></div>
              {history.length === 0 ? <div className="tbl-empty">No log records yet. Print some jobs first!</div> : history.map((j, i) => (
                <div className="tbl-row" key={`log-${j.id}-${i}`}>
                  <span style={{ color: "var(--text-secondary)" }}>{i + 1}</span>
                  <span style={{ fontWeight: 600 }}>{j.name}</span>
                  <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{j.at}</span>
                </div>
              ))}
            </div>
          )}

          {/* ===== ANALYTICS ===== */}
          {tab === "analytics" && (<>
            <div className="card">
              <div className="card-header">{I.bar("#166534")} Queue Analytics</div>
              <div className="stats">
                <div className="stat-card"><div className="stat-num">{queue.length}</div><div className="stat-lbl">Pending</div></div>
                <div className="stat-card"><div className="stat-num">{busy ? 1 : 0}</div><div className="stat-lbl">Active</div></div>
                <div className="stat-card"><div className="stat-num">{done}</div><div className="stat-lbl">Total Processed</div></div>
                <div className="stat-card"><div className="stat-num">{auto ? "ON" : "OFF"}</div><div className="stat-lbl">Auto-Print</div></div>
              </div>
            </div>
            <div className="card">
              <div className="card-header">{I.settings()} Settings</div>
              <div className="settings-grid">
                <button className={`btn ${sound ? "btn-primary" : "btn-ghost"}`} onClick={() => setSound(!sound)}>
                  {sound ? I.vol() : I.mute()} Sound {sound ? "ON" : "OFF"}
                </button>
                <button className={`btn ${auto ? "btn-primary" : "btn-ghost"}`} onClick={() => { setAuto(!auto); show(auto ? "Auto OFF" : "Auto ON", "info"); }}>
                  {I.zap()} Auto {auto ? "ON" : "OFF"}
                </button>
              </div>
            </div>
          </>)}
        </div>
      </div>
    </div>
  );
}
