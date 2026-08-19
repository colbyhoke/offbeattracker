import React, { useState, useMemo } from "react";
import {
  Check, Waves, Moon, Plus, Lock, Eye, FileText, Link2,
  Sun, Send, Sparkles, Upload, ChevronRight
} from "lucide-react";

/* ============================================================
   Offbeat Wellness — Collective companion (prototype)
   Feel-first prototype: all data is in memory and resets on reload.
   ============================================================ */

/* The logo, straight off the Offbeat Wellness site. */
const LOGO = "https://commondatastorage.googleapis.com/offeringtree.com/production/uploads/business/square_logo/647540af-303f-4507-8460-d15eaf7812fc/647540af-303f-4507-8460-d15eaf7812fc_1742437376412_remoteSquareLogoUrl.png?1742437402";

/* ============================================================
   BRAND TOKENS — the only place colours are defined.
   Swap these three hexes and the whole app follows.
   ------------------------------------------------------------
   --accent   assigned-by-Rachael, "tended", primary buttons
   --accent-2 the member's own practices, "not today"
   --accent-3 highlights, "a version of it", uploaded files
   ============================================================ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Karla:wght@400;500;600&display=swap');

/* --- Dusk (default) --- */
.ow-root {
  --accent:#84A47B;
  --accent-2:#A294CC;
  --accent-3:#D2A06B;
  --on-accent:#16210F;
  --accent-wash: rgba(132,164,123,0.16);
  --accent-2-wash: rgba(162,148,204,0.14);
  --accent-3-wash: rgba(210,160,107,0.14);
  --accent-line: rgba(132,164,123,0.40);
  --accent-2-line: rgba(162,148,204,0.40);

  --ink:#1E1B24;
  --veil:#26222E;
  --raise:#302B3A;
  --line:#3E3849;
  --mist:#EDE7DE;
  --dusk:#9A91A6;
  --faint:#4A4356;
  --bar:#17141C;
  background: var(--ink);
  color: var(--mist);
  font-family: 'Karla', ui-sans-serif, system-ui, sans-serif;
  min-height: 100vh;
  font-size: 15px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
}
.ow-root *, .ow-root *::before, .ow-root *::after { box-sizing: border-box; }

/* --- Daylight --- */
.ow-root.is-light {
  --accent:#55764D;
  --accent-2:#6B5B99;
  --accent-3:#A4682C;
  --on-accent:#FFFCF7;
  --accent-wash: rgba(85,118,77,0.12);
  --accent-2-wash: rgba(107,91,153,0.11);
  --accent-3-wash: rgba(164,104,44,0.11);
  --accent-line: rgba(85,118,77,0.45);
  --accent-2-line: rgba(107,91,153,0.45);

  --ink:#F4EFE6;
  --veil:#FFFCF7;
  --raise:#EBE3D6;
  --line:#DCD2C2;
  --mist:#2A2431;
  --dusk:#6B6176;
  --faint:#B6AB9C;
  --bar:#EBE3D6;
}

.ow-display { font-family: 'Fraunces', Georgia, serif; font-weight: 600; letter-spacing: -0.015em; }
.ow-eyebrow {
  font-size: 10.5px; letter-spacing: 0.16em; text-transform: uppercase;
  color: var(--dusk); font-weight: 600;
}
.ow-dim { color: var(--dusk); }
.ow-tiny { font-size: 12.5px; }

.ow-shell { max-width: 480px; margin: 0 auto; padding: 0 18px 96px; }

.ow-demobar {
  border-bottom: 1px solid var(--line); background: var(--bar);
  padding: 9px 18px; display: flex; align-items: center; gap: 10px;
  flex-wrap: wrap; justify-content: center;
}
.ow-demolabel { font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--faint); }
.ow-demobtn {
  font: inherit; font-size: 12px; cursor: pointer; border-radius: 999px;
  padding: 4px 12px; background: transparent; color: var(--dusk);
  border: 1px solid var(--line);
}
.ow-demobtn.is-on { background: var(--raise); color: var(--mist); border-color: var(--faint); }

.ow-card {
  background: var(--veil); border: 1px solid var(--line);
  border-radius: 14px; padding: 16px;
}
.ow-card + .ow-card { margin-top: 10px; }

.ow-btn {
  font: inherit; cursor: pointer; border-radius: 10px; border: 1px solid var(--line);
  background: var(--raise); color: var(--mist); padding: 9px 14px; font-size: 13.5px;
}
.ow-btn:hover { border-color: var(--faint); }
.ow-btn-quiet { background: transparent; color: var(--dusk); }
.ow-btn-primary { background: var(--accent); border-color: var(--accent); color: var(--on-accent); font-weight: 600; }

.ow-root button:focus-visible, .ow-root input:focus-visible, .ow-root textarea:focus-visible, .ow-root select:focus-visible {
  outline: 2px solid var(--accent-3); outline-offset: 2px;
}

.ow-input {
  font: inherit; font-size: 14px; width: 100%; background: var(--ink);
  border: 1px solid var(--line); border-radius: 10px; padding: 10px 12px;
  color: var(--mist);
}
.ow-input::placeholder { color: var(--faint); }

/* state pills */
.ow-state {
  font: inherit; font-size: 12.5px; cursor: pointer; display: flex; align-items: center;
  justify-content: center; gap: 6px; flex: 1; padding: 9px 4px; border-radius: 10px;
  border: 1px solid var(--line); background: transparent; color: var(--dusk);
}
.ow-state.on-tended { background: var(--accent-wash); border-color: var(--accent); color: var(--accent); }
.ow-state.on-modified { background: var(--accent-3-wash); border-color: var(--accent-3); color: var(--accent-3); }
.ow-state.on-rest { background: var(--accent-2-wash); border-color: var(--accent-2); color: var(--accent-2); }

/* rhythm ribbon */
.ow-ribbon { display: flex; align-items: center; gap: 7px; }
.ow-week { display: flex; gap: 3px; }
.ow-mark { width: 8px; height: 8px; border-radius: 999px; background: var(--faint); opacity: 0.35; }
.ow-mark.m-tended { background: var(--accent); opacity: 1; }
.ow-mark.m-modified { background: transparent; border: 1.5px solid var(--accent-3); opacity: 1; }
.ow-mark.m-rest { background: transparent; border-bottom: 1.5px solid var(--accent-2); border-radius: 0; height: 8px; opacity: 0.9; }
.ow-mark.m-off { opacity: 0.14; }

.ow-tag {
  font-size: 10.5px; letter-spacing: 0.1em; text-transform: uppercase; font-weight: 600;
  padding: 2px 8px; border-radius: 999px; border: 1px solid var(--line); color: var(--dusk);
  white-space: nowrap;
}
.ow-tag.t-rachael { color: var(--accent); border-color: var(--accent-line); }
.ow-tag.t-self { color: var(--accent-2); border-color: var(--accent-2-line); }

.ow-nav { display: flex; gap: 4px; padding: 4px; background: var(--veil); border: 1px solid var(--line); border-radius: 12px; }
.ow-navbtn {
  font: inherit; font-size: 13px; cursor: pointer; flex: 1; padding: 8px 6px;
  border-radius: 9px; border: none; background: transparent; color: var(--dusk);
}
.ow-navbtn.is-on { background: var(--raise); color: var(--mist); font-weight: 600; }

.ow-rule { height: 1px; background: var(--line); border: none; margin: 22px 0; }

.ow-logo {
  width: 40px; height: 40px; border-radius: 10px; object-fit: cover;
  border: 1px solid var(--line); background: var(--veil); flex-shrink: 0;
}
.ow-wordmark { font-size: 17px; line-height: 1.1; }
.ow-themebtn {
  font: inherit; cursor: pointer; margin-left: auto; flex-shrink: 0;
  width: 34px; height: 34px; display: flex; align-items: center; justify-content: center;
  border-radius: 999px; border: 1px solid var(--line); background: transparent; color: var(--dusk);
}
.ow-themebtn:hover { color: var(--mist); border-color: var(--faint); }

.ow-toggle {
  font: inherit; font-size: 12px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
  background: transparent; border: 1px solid var(--line); border-radius: 999px;
  padding: 4px 10px; color: var(--dusk);
}
.ow-toggle.is-shared { color: var(--accent); border-color: var(--accent-line); }

.ow-lowcap { opacity: 0.45; }

@media (prefers-reduced-motion: reduce) {
  .ow-root *, .ow-root *::before, .ow-root *::after {
    animation-duration: 0.001ms !important; transition-duration: 0.001ms !important;
  }
}
`;

/* ---------------- season + mock data ---------------- */

const SEASON = {
  name: "Late Summer",
  theme: "Cooling + Completion",
  note: "The heat is still here but the light is already turning. This month we stop starting things and let a few finish.",
  ritual: "Sunday evening: name one thing you're letting end this season. Write it down. No plan required.",
};

const MEMBERS = [
  { id: "wren", name: "Wren" },
  { id: "dani", name: "Dani" },
  { id: "marisol", name: "Marisol" },
  { id: "theo", name: "Theo" },
];

let uid = 100;
const nid = () => `h${uid++}`;

const seedHabits = [
  // Wren — the demo member
  { id: nid(), member: "wren", title: "Tongue scraping + warm water", detail: "Before anything else. Two minutes, tops.", cadence: "Most mornings", size: "small", source: "rachael", shared: true, seed: 3 },
  { id: nid(), member: "wren", title: "Sanctuary session", detail: "Tuesday and Thursday, live. Camera optional, always.", cadence: "2× per week", size: "deep", source: "rachael", shared: true, seed: 11 },
  { id: nid(), member: "wren", title: "Cooling breath before bed", detail: "Sitali or just a long exhale. Three rounds is enough.", cadence: "Most evenings", size: "small", source: "rachael", shared: true, seed: 7 },
  { id: nid(), member: "wren", title: "Abhyanga — coconut oil", detail: "Season's oil. Even just feet and ears counts.", cadence: "3× per week", size: "medium", source: "rachael", shared: false, seed: 19 },
  { id: nid(), member: "wren", title: "Walk without headphones", detail: "My own. Ten minutes, no podcast, no calls.", cadence: "Most days", size: "medium", source: "self", shared: true, seed: 5 },
  { id: nid(), member: "wren", title: "Text my sister back", detail: "Just this one. Private.", cadence: "Weekly", size: "small", source: "self", shared: false, seed: 23 },
  // others, for the leader view
  { id: nid(), member: "dani", title: "Tongue scraping + warm water", detail: "", cadence: "Most mornings", size: "small", source: "rachael", shared: true, seed: 13 },
  { id: nid(), member: "dani", title: "Sanctuary session", detail: "", cadence: "2× per week", size: "deep", source: "rachael", shared: true, seed: 2 },
  { id: nid(), member: "dani", title: "Yoga nidra", detail: "", cadence: "3× per week", size: "medium", source: "self", shared: false, seed: 29 },
  { id: nid(), member: "marisol", title: "Sanctuary session", detail: "", cadence: "2× per week", size: "deep", source: "rachael", shared: true, seed: 17 },
  { id: nid(), member: "marisol", title: "Cooling breath before bed", detail: "", cadence: "Most evenings", size: "small", source: "rachael", shared: false, seed: 31 },
  { id: nid(), member: "theo", title: "Tongue scraping + warm water", detail: "", cadence: "Most mornings", size: "small", source: "rachael", shared: false, seed: 37 },
  { id: nid(), member: "theo", title: "Sanctuary session", detail: "", cadence: "2× per week", size: "deep", source: "rachael", shared: false, seed: 41 },
];

const seedLibrary = [
  { id: "r1", kind: "pdf", title: "Late Summer ritual guide", detail: "The month's theme, the Sunday practice, and the grocery list.", meta: "PDF · 1.8 MB", audience: "Everyone" },
  { id: "r2", kind: "link", title: "On-demand class library", detail: "Every recorded class, sorted by length. Start with anything under 20 minutes.", meta: "OfferingTree", audience: "Everyone" },
  { id: "r3", kind: "pdf", title: "Cooling foods, one page", detail: "Fridge-door version. No macros, no rules.", meta: "PDF · 420 KB", audience: "Everyone" },
  { id: "r4", kind: "link", title: "Program catalog", detail: "The whole year in one place, if you like knowing what's coming.", meta: "Canva", audience: "Everyone" },
  { id: "r5", kind: "pdf", title: "Wren — intake findings", detail: "Your report from the coaching intake.", meta: "PDF · 640 KB", audience: "Wren" },
];

const seedNotes = [
  { id: "n1", member: "wren", day: "Aug 16", text: "Skipped Thursday. Big week at work and I chose sleep. Not spiraling about it." },
  { id: "n2", member: "marisol", day: "Aug 14", text: "The cooling breath is the only one sticking and honestly that's fine?" },
];

/* deterministic, organic-looking history so ribbons feel real */
function historyFor(seed) {
  const out = [];
  let s = seed * 9301 + 49297;
  for (let i = 34; i >= 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const r = s / 233280;
    if (r < 0.05) out.push("off");
    else if (r < 0.5) out.push("tended");
    else if (r < 0.68) out.push("modified");
    else if (r < 0.84) out.push("rest");
    else out.push("none");
  }
  return out;
}

/* ---------------- small pieces ---------------- */

function Ribbon({ seed, today }) {
  const days = useMemo(() => historyFor(seed), [seed]);
  const marks = [...days];
  if (today) marks[marks.length - 1] = today;
  const weeks = [0, 1, 2, 3, 4].map((w) => marks.slice(w * 7, w * 7 + 7));
  return (
    <div className="ow-ribbon" aria-hidden="true">
      {weeks.map((week, wi) => (
        <div className="ow-week" key={wi}>
          {week.map((m, di) => (
            <span key={di} className={`ow-mark ${m === "tended" ? "m-tended" : m === "modified" ? "m-modified" : m === "rest" ? "m-rest" : m === "off" ? "m-off" : ""}`} />
          ))}
        </div>
      ))}
    </div>
  );
}

function returnsIn28(seed, today) {
  const days = historyFor(seed).slice(-28);
  let n = days.filter((d) => d === "tended" || d === "modified").length;
  if (today === "tended" || today === "modified") n += 1;
  return n;
}

function Legend() {
  const items = [
    ["m-tended", "tended it"],
    ["m-modified", "a version of it"],
    ["m-rest", "not today"],
    ["", "nothing logged"],
  ];
  return (
    <div className="flex flex-wrap items-center gap-4 ow-tiny ow-dim">
      {items.map(([cls, label]) => (
        <span className="flex items-center gap-2" key={label}>
          <span className={`ow-mark ${cls}`} />
          {label}
        </span>
      ))}
    </div>
  );
}

/* ---------------- member: today ---------------- */

function HabitRow({ habit, mark, onMark, onShare, dimmed }) {
  return (
    <div className={`ow-card ${dimmed ? "ow-lowcap" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div style={{ minWidth: 0 }}>
          <div className="ow-display" style={{ fontSize: 17 }}>{habit.title}</div>
          {habit.detail ? <div className="ow-tiny ow-dim" style={{ marginTop: 3 }}>{habit.detail}</div> : null}
        </div>
        <span className={`ow-tag ${habit.source === "rachael" ? "t-rachael" : "t-self"}`}>
          {habit.source === "rachael" ? "Rachael" : "Mine"}
        </span>
      </div>

      <div className="flex items-center gap-2" style={{ marginTop: 12 }}>
        <button className={`ow-state ${mark === "tended" ? "on-tended" : ""}`} onClick={() => onMark("tended")}>
          <Check size={14} /> Tended it
        </button>
        <button className={`ow-state ${mark === "modified" ? "on-modified" : ""}`} onClick={() => onMark("modified")}>
          <Waves size={14} /> A version
        </button>
        <button className={`ow-state ${mark === "rest" ? "on-rest" : ""}`} onClick={() => onMark("rest")}>
          <Moon size={14} /> Not today
        </button>
      </div>

      <div className="flex items-center justify-between gap-3" style={{ marginTop: 12 }}>
        <span className="ow-tiny ow-dim">{habit.cadence}</span>
        <button className={`ow-toggle ${habit.shared ? "is-shared" : ""}`} onClick={onShare}>
          {habit.shared ? <Eye size={12} /> : <Lock size={12} />}
          {habit.shared ? "Rachael sees this" : "Just for me"}
        </button>
      </div>
    </div>
  );
}

function TodayView({ habits, marks, setMark, toggleShare, capacity, setCapacity, onAdd, note, setNote, onSendNote, noteSent }) {
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState({ title: "", cadence: "Most days", size: "small" });

  const caps = [
    ["low", "Not much"],
    ["some", "Some"],
    ["plenty", "Plenty"],
  ];

  const ordered = [...habits].sort((a, b) => {
    if (capacity !== "low") return 0;
    const w = (h) => (h.size === "deep" ? 2 : h.size === "medium" ? 1 : 0);
    return w(a) - w(b);
  });

  return (
    <div>
      <div className="ow-card" style={{ marginTop: 14 }}>
        <div className="ow-eyebrow">{SEASON.name} · {SEASON.theme}</div>
        <div className="ow-tiny" style={{ marginTop: 6, color: "var(--mist)" }}>{SEASON.note}</div>
      </div>

      <div className="ow-card">
        <div className="ow-eyebrow">How much is available today?</div>
        <div className="flex gap-2" style={{ marginTop: 10 }}>
          {caps.map(([k, label]) => (
            <button key={k} className={`ow-state ${capacity === k ? "on-tended" : ""}`} onClick={() => setCapacity(k)}>
              {label}
            </button>
          ))}
        </div>
        {capacity === "low" ? (
          <div className="ow-tiny ow-dim" style={{ marginTop: 10 }}>
            Smallest things first. The rest are still down there if you want them.
          </div>
        ) : null}
      </div>

      <hr className="ow-rule" />

      <div className="flex items-baseline justify-between">
        <h2 className="ow-display" style={{ fontSize: 22, margin: 0 }}>Tuesday</h2>
        <span className="ow-eyebrow">Aug 18</span>
      </div>

      <div style={{ marginTop: 12 }}>
        {ordered.map((h) => (
          <HabitRow
            key={h.id}
            habit={h}
            mark={marks[h.id]}
            onMark={(m) => setMark(h.id, m)}
            onShare={() => toggleShare(h.id)}
            dimmed={capacity === "low" && h.size === "deep"}
          />
        ))}
      </div>

      <div style={{ marginTop: 10 }}>
        {adding ? (
          <div className="ow-card">
            <div className="ow-eyebrow">Add something of your own</div>
            <input
              className="ow-input"
              style={{ marginTop: 10 }}
              placeholder="What do you want to come back to?"
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            />
            <div className="flex gap-2" style={{ marginTop: 8 }}>
              <select className="ow-input" value={draft.cadence} onChange={(e) => setDraft({ ...draft, cadence: e.target.value })}>
                <option>Most days</option>
                <option>Most mornings</option>
                <option>Most evenings</option>
                <option>2× per week</option>
                <option>3× per week</option>
                <option>Weekly</option>
                <option>This season</option>
              </select>
              <select className="ow-input" value={draft.size} onChange={(e) => setDraft({ ...draft, size: e.target.value })}>
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="deep">Deep</option>
              </select>
            </div>
            <div className="flex gap-2" style={{ marginTop: 10 }}>
              <button
                className="ow-btn ow-btn-primary"
                onClick={() => {
                  if (!draft.title.trim()) return;
                  onAdd({ ...draft, title: draft.title.trim() });
                  setDraft({ title: "", cadence: "Most days", size: "small" });
                  setAdding(false);
                }}
              >
                Add it
              </button>
              <button className="ow-btn ow-btn-quiet" onClick={() => setAdding(false)}>Cancel</button>
            </div>
            <div className="ow-tiny ow-dim" style={{ marginTop: 10 }}>
              Yours start private. You can share it with Rachael any time.
            </div>
          </div>
        ) : (
          <button className="ow-btn ow-btn-quiet" style={{ width: "100%" }} onClick={() => setAdding(true)}>
            <span className="flex items-center justify-center gap-2"><Plus size={15} /> Add something of your own</span>
          </button>
        )}
      </div>

      <hr className="ow-rule" />

      <div className="ow-card">
        <div className="ow-eyebrow">Anything you want to send Rachael?</div>
        <textarea
          className="ow-input"
          rows={3}
          style={{ marginTop: 10, resize: "vertical" }}
          placeholder="Optional. She only sees this if you send it."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <div className="flex items-center justify-between gap-3" style={{ marginTop: 10 }}>
          <span className="ow-tiny ow-dim">{noteSent ? "Sent. That's all she gets." : "Nothing sends automatically."}</span>
          <button className="ow-btn" onClick={onSendNote} disabled={!note.trim()}>
            <span className="flex items-center gap-2"><Send size={14} /> Send</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- member: rhythm ---------------- */

function RhythmView({ habits, marks }) {
  return (
    <div>
      <div style={{ marginTop: 16 }}>
        <h2 className="ow-display" style={{ fontSize: 22, margin: 0 }}>Your rhythm</h2>
        <p className="ow-tiny ow-dim" style={{ marginTop: 6 }}>
          Five weeks, left to right. There's no score here and nothing to break — a gap is just a gap.
        </p>
      </div>

      <div style={{ marginTop: 14 }}>
        <Legend />
      </div>

      <div style={{ marginTop: 16 }}>
        {habits.map((h) => (
          <div className="ow-card" key={h.id}>
            <div className="flex items-start justify-between gap-3">
              <div className="ow-display" style={{ fontSize: 16 }}>{h.title}</div>
              <span className={`ow-tag ${h.source === "rachael" ? "t-rachael" : "t-self"}`}>
                {h.source === "rachael" ? "Rachael" : "Mine"}
              </span>
            </div>
            <div style={{ marginTop: 12 }}>
              <Ribbon seed={h.seed} today={marks[h.id]} />
            </div>
            <div className="ow-tiny ow-dim" style={{ marginTop: 10 }}>
              You've come back to this {returnsIn28(h.seed, marks[h.id])} times in the last four weeks.
            </div>
          </div>
        ))}
      </div>

      <div className="ow-card" style={{ marginTop: 14, borderStyle: "dashed" }}>
        <div className="flex items-start gap-3">
          <Sparkles size={16} style={{ color: "var(--accent-3)", flexShrink: 0, marginTop: 2 }} />
          <div>
            <div className="ow-display" style={{ fontSize: 15 }}>Season's ritual</div>
            <div className="ow-tiny ow-dim" style={{ marginTop: 4 }}>{SEASON.ritual}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- library ---------------- */

function ResourceCard({ r, showAudience }) {
  const Icon = r.kind === "pdf" ? FileText : Link2;
  return (
    <div className="ow-card">
      <div className="flex items-start gap-3">
        <Icon size={17} style={{ color: r.kind === "pdf" ? "var(--accent-3)" : "var(--accent-2)", flexShrink: 0, marginTop: 3 }} />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div className="ow-display" style={{ fontSize: 16 }}>{r.title}</div>
          <div className="ow-tiny ow-dim" style={{ marginTop: 3 }}>{r.detail}</div>
          <div className="flex items-center gap-2 ow-tiny ow-dim" style={{ marginTop: 8 }}>
            <span>{r.meta}</span>
            {showAudience ? <><span>·</span><span>{r.audience}</span></> : null}
          </div>
        </div>
        <ChevronRight size={16} style={{ color: "var(--faint)", flexShrink: 0, marginTop: 4 }} />
      </div>
    </div>
  );
}

function LibraryView({ library, memberName }) {
  const mine = library.filter((r) => r.audience === "Everyone" || r.audience === memberName);
  return (
    <div>
      <div style={{ marginTop: 16 }}>
        <h2 className="ow-display" style={{ fontSize: 22, margin: 0 }}>Library</h2>
        <p className="ow-tiny ow-dim" style={{ marginTop: 6 }}>
          What Rachael has put here for you. Nothing expires.
        </p>
      </div>
      <div style={{ marginTop: 14 }}>
        {mine.map((r) => <ResourceCard key={r.id} r={r} />)}
      </div>
    </div>
  );
}

/* ---------------- leader ---------------- */

function LeaderView({ habits, library, notes, onAssign, onAddResource }) {
  const [tab, setTab] = useState("people");
  const [assignTo, setAssignTo] = useState("wren");
  const [assignDraft, setAssignDraft] = useState({ title: "", detail: "", cadence: "Most days", size: "small" });
  const [resDraft, setResDraft] = useState({ title: "", detail: "", kind: "pdf", audience: "Everyone" });
  const [flash, setFlash] = useState("");

  return (
    <div>
      <div style={{ marginTop: 14 }}>
        <div className="ow-eyebrow">Leader view · Rachael</div>
        <h2 className="ow-display" style={{ fontSize: 24, margin: "6px 0 0" }}>The Collective</h2>
        <p className="ow-tiny ow-dim" style={{ marginTop: 6 }}>
          You see what members choose to share. Everything else stays theirs.
        </p>
      </div>

      <div className="ow-nav" style={{ marginTop: 16 }}>
        {[["people", "People"], ["assign", "Assign"], ["files", "Files"]].map(([k, label]) => (
          <button key={k} className={`ow-navbtn ${tab === k ? "is-on" : ""}`} onClick={() => setTab(k)}>{label}</button>
        ))}
      </div>

      {tab === "people" ? (
        <div style={{ marginTop: 16 }}>
          <Legend />
          <div style={{ marginTop: 14 }}>
            {MEMBERS.map((m) => {
              const hs = habits.filter((h) => h.member === m.id);
              const shared = hs.filter((h) => h.shared);
              const privateCount = hs.length - shared.length;
              const theirNotes = notes.filter((n) => n.member === m.id);
              return (
                <div className="ow-card" key={m.id}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="ow-display" style={{ fontSize: 18 }}>{m.name}</div>
                    <span className="ow-tag">{shared.length} shared</span>
                  </div>

                  {shared.length === 0 ? (
                    <div className="ow-tiny ow-dim" style={{ marginTop: 10 }}>
                      Nothing shared right now. They're here — that's the part you can see.
                    </div>
                  ) : (
                    <div style={{ marginTop: 12 }}>
                      {shared.map((h) => (
                        <div key={h.id} style={{ marginBottom: 12 }}>
                          <div className="ow-tiny" style={{ marginBottom: 6 }}>{h.title}</div>
                          <Ribbon seed={h.seed} />
                        </div>
                      ))}
                    </div>
                  )}

                  {privateCount > 0 ? (
                    <div className="flex items-center gap-2 ow-tiny ow-dim" style={{ marginTop: 4 }}>
                      <Lock size={12} /> Keeps {privateCount} practice{privateCount > 1 ? "s" : ""} private
                    </div>
                  ) : null}

                  {theirNotes.map((n) => (
                    <div key={n.id} style={{ marginTop: 12, paddingLeft: 12, borderLeft: "2px solid var(--accent-2)" }}>
                      <div className="ow-tiny ow-dim">{n.day}</div>
                      <div className="ow-tiny" style={{ marginTop: 2 }}>{n.text}</div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {tab === "assign" ? (
        <div style={{ marginTop: 16 }}>
          <div className="ow-card">
            <div className="ow-eyebrow">Assign a practice</div>
            <select className="ow-input" style={{ marginTop: 10 }} value={assignTo} onChange={(e) => setAssignTo(e.target.value)}>
              <option value="everyone">Everyone in the Collective</option>
              {MEMBERS.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
            <input
              className="ow-input" style={{ marginTop: 8 }}
              placeholder="Practice — e.g. Cooling breath before bed"
              value={assignDraft.title}
              onChange={(e) => setAssignDraft({ ...assignDraft, title: e.target.value })}
            />
            <input
              className="ow-input" style={{ marginTop: 8 }}
              placeholder="One line of how, in your words"
              value={assignDraft.detail}
              onChange={(e) => setAssignDraft({ ...assignDraft, detail: e.target.value })}
            />
            <div className="flex gap-2" style={{ marginTop: 8 }}>
              <select className="ow-input" value={assignDraft.cadence} onChange={(e) => setAssignDraft({ ...assignDraft, cadence: e.target.value })}>
                <option>Most days</option>
                <option>Most mornings</option>
                <option>Most evenings</option>
                <option>2× per week</option>
                <option>3× per week</option>
                <option>Weekly</option>
                <option>This season</option>
              </select>
              <select className="ow-input" value={assignDraft.size} onChange={(e) => setAssignDraft({ ...assignDraft, size: e.target.value })}>
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="deep">Deep</option>
              </select>
            </div>
            <button
              className="ow-btn ow-btn-primary" style={{ marginTop: 10, width: "100%" }}
              onClick={() => {
                if (!assignDraft.title.trim()) return;
                onAssign(assignTo, assignDraft);
                setFlash(`Assigned to ${assignTo === "everyone" ? "everyone" : MEMBERS.find((m) => m.id === assignTo).name}.`);
                setAssignDraft({ title: "", detail: "", cadence: "Most days", size: "small" });
              }}
            >
              Assign it
            </button>
            {flash ? <div className="ow-tiny" style={{ marginTop: 10, color: "var(--accent)" }}>{flash} Switch to Wren's view to see it.</div> : null}
            <div className="ow-tiny ow-dim" style={{ marginTop: 10 }}>
              Assigned practices are visible to you by default. Members can make any of them private.
            </div>
          </div>
        </div>
      ) : null}

      {tab === "files" ? (
        <div style={{ marginTop: 16 }}>
          <div className="ow-card">
            <div className="ow-eyebrow">Add to the library</div>
            <div className="flex gap-2" style={{ marginTop: 10 }}>
              <button className={`ow-state ${resDraft.kind === "pdf" ? "on-modified" : ""}`} onClick={() => setResDraft({ ...resDraft, kind: "pdf" })}>
                <Upload size={14} /> Upload a file
              </button>
              <button className={`ow-state ${resDraft.kind === "link" ? "on-rest" : ""}`} onClick={() => setResDraft({ ...resDraft, kind: "link" })}>
                <Link2 size={14} /> Paste a link
              </button>
            </div>
            <input
              className="ow-input" style={{ marginTop: 8 }}
              placeholder="Title — what members will see"
              value={resDraft.title}
              onChange={(e) => setResDraft({ ...resDraft, title: e.target.value })}
            />
            <input
              className="ow-input" style={{ marginTop: 8 }}
              placeholder="One line: what it's for"
              value={resDraft.detail}
              onChange={(e) => setResDraft({ ...resDraft, detail: e.target.value })}
            />
            <select className="ow-input" style={{ marginTop: 8 }} value={resDraft.audience} onChange={(e) => setResDraft({ ...resDraft, audience: e.target.value })}>
              <option>Everyone</option>
              {MEMBERS.map((m) => <option key={m.id}>{m.name}</option>)}
            </select>
            <button
              className="ow-btn ow-btn-primary" style={{ marginTop: 10, width: "100%" }}
              onClick={() => {
                if (!resDraft.title.trim()) return;
                onAddResource(resDraft);
                setResDraft({ title: "", detail: "", kind: "pdf", audience: "Everyone" });
              }}
            >
              {resDraft.kind === "pdf" ? "Choose file and add" : "Add link"}
            </button>
            <div className="ow-tiny ow-dim" style={{ marginTop: 10 }}>
              In the prototype the upload button doesn't open a file picker yet.
            </div>
          </div>

          <div style={{ marginTop: 14 }}>
            {library.map((r) => <ResourceCard key={r.id} r={r} showAudience />)}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* ---------------- app ---------------- */

export default function App() {
  const [role, setRole] = useState("member");
  const [theme, setTheme] = useState("dusk");
  const [tab, setTab] = useState("today");
  const [habits, setHabits] = useState(seedHabits);
  const [library, setLibrary] = useState(seedLibrary);
  const [notes, setNotes] = useState(seedNotes);
  const [marks, setMarks] = useState({});
  const [capacity, setCapacity] = useState("some");
  const [note, setNote] = useState("");
  const [noteSent, setNoteSent] = useState(false);

  const wrenHabits = habits.filter((h) => h.member === "wren");

  const setMark = (id, m) => setMarks((prev) => ({ ...prev, [id]: prev[id] === m ? undefined : m }));
  const toggleShare = (id) => setHabits((hs) => hs.map((h) => (h.id === id ? { ...h, shared: !h.shared } : h)));

  const addOwn = (d) =>
    setHabits((hs) => [...hs, { id: nid(), member: "wren", title: d.title, detail: "", cadence: d.cadence, size: d.size, source: "self", shared: false, seed: Math.floor(Math.random() * 90) + 3 }]);

  const assign = (to, d) => {
    const targets = to === "everyone" ? MEMBERS.map((m) => m.id) : [to];
    setHabits((hs) => [
      ...hs,
      ...targets.map((mid) => ({
        id: nid(), member: mid, title: d.title, detail: d.detail, cadence: d.cadence,
        size: d.size, source: "rachael", shared: true, seed: Math.floor(Math.random() * 90) + 3,
      })),
    ]);
  };

  const addResource = (d) =>
    setLibrary((ls) => [
      { id: `r${Date.now()}`, kind: d.kind, title: d.title, detail: d.detail, meta: d.kind === "pdf" ? "PDF · new" : "Link", audience: d.audience },
      ...ls,
    ]);

  const sendNote = () => {
    if (!note.trim()) return;
    setNotes((ns) => [{ id: `n${Date.now()}`, member: "wren", day: "Aug 18", text: note.trim() }, ...ns]);
    setNote("");
    setNoteSent(true);
  };

  return (
    <div className={`ow-root ${theme === "daylight" ? "is-light" : ""}`}>
      <style>{CSS}</style>

      <div className="ow-demobar">
        <span className="ow-demolabel">Prototype — switch view</span>
        <button className={`ow-demobtn ${role === "member" ? "is-on" : ""}`} onClick={() => setRole("member")}>Wren (member)</button>
        <button className={`ow-demobtn ${role === "leader" ? "is-on" : ""}`} onClick={() => setRole("leader")}>Rachael (leader)</button>
      </div>

      <div className="ow-shell">
        <div className="flex items-center gap-3" style={{ padding: "20px 0 4px" }}>
          <img className="ow-logo" src={LOGO} alt="Offbeat Wellness" />
          <div style={{ minWidth: 0 }}>
            <div className="ow-display ow-wordmark">Offbeat Wellness</div>
            <div className="ow-eyebrow" style={{ marginTop: 2 }}>The Collective</div>
          </div>
          <button
            className="ow-themebtn"
            onClick={() => setTheme(theme === "dusk" ? "daylight" : "dusk")}
            aria-label={theme === "dusk" ? "Switch to daylight" : "Switch to dusk"}
            title={theme === "dusk" ? "Daylight" : "Dusk"}
          >
            {theme === "dusk" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>

        {role === "member" ? (
          <>
            <div className="ow-nav" style={{ marginTop: 14 }}>
              {[["today", "Today"], ["rhythm", "Rhythm"], ["library", "Library"]].map(([k, label]) => (
                <button key={k} className={`ow-navbtn ${tab === k ? "is-on" : ""}`} onClick={() => setTab(k)}>{label}</button>
              ))}
            </div>

            {tab === "today" ? (
              <TodayView
                habits={wrenHabits} marks={marks} setMark={setMark} toggleShare={toggleShare}
                capacity={capacity} setCapacity={setCapacity} onAdd={addOwn}
                note={note} setNote={setNote} onSendNote={sendNote} noteSent={noteSent}
              />
            ) : null}
            {tab === "rhythm" ? <RhythmView habits={wrenHabits} marks={marks} /> : null}
            {tab === "library" ? <LibraryView library={library} memberName="Wren" /> : null}
          </>
        ) : (
          <LeaderView habits={habits} library={library} notes={notes} onAssign={assign} onAddResource={addResource} />
        )}
      </div>
    </div>
  );
}
