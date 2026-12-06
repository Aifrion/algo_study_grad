import React, { useEffect, useState } from "react";

// ── Storage ──
export function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      window.dispatchEvent(new Event("storage-unavailable"));
    }
  }, [key, value]);
  return [value, setValue];
}

// ── Navigation ──
export function go(to) {
  if (location.hash.slice(1) !== to) location.hash = to;
  window.scrollTo({ top: 0, behavior: "instant" });
}
export function Link({ to, className, children, ...rest }) {
  return (
    <a
      href={"#" + to}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        go(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

// ── Inline text: **bold**, `mono` ──
export function Rich({ text }) {
  if (typeof text !== "string") return text;
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((p, i) =>
    p.startsWith("**") ? (
      <strong key={i}>{p.slice(2, -2)}</strong>
    ) : p.startsWith("`") ? (
      <code key={i}>{p.slice(1, -1)}</code>
    ) : (
      <React.Fragment key={i}>{p}</React.Fragment>
    ),
  );
}

// ── Block content used by problems ──
export function Blocks({ blocks }) {
  return blocks.map((b, i) => {
    if (typeof b === "string") return <p key={i}><Rich text={b} /></p>;
    if (b.formula) return <p key={i} className="formula"><Rich text={b.formula} /></p>;
    if (b.list) return <ul key={i}>{b.list.map((x, j) => <li key={j}><Rich text={x} /></li>)}</ul>;
    if (b.steps) return <ol key={i}>{b.steps.map((x, j) => <li key={j}><Rich text={x} /></li>)}</ol>;
    if (b.table) return <Table key={i} head={b.table.head} rows={b.table.rows} />;
    return null;
  });
}
export function Table({ head, rows, caption }) {
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label={caption || "Table"}>
      <table>
        {caption && <caption>{caption}</caption>}
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row"><Rich text={c} /></th> : <td key={j}><Rich text={c} /></td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Days until the exam (Pacific time) ──
export function daysLeft(now = new Date()) {
  const local = now.toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" });
  return Math.ceil((Date.UTC(2026, 11, 8) - Date.parse(local + "T00:00:00Z")) / 86400000);
}

// ── Problem progress helpers ──
export function problemStatus(progress, p) {
  const st = progress.problems?.[p.id]?.parts || {};
  const done = p.parts.filter((x) => st[x.key]).length;
  return { done, total: p.parts.length, state: done === 0 ? "new" : done === p.parts.length ? "done" : "started" };
}

// ── Drawn icons (one stroke family) ──
const paths = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  back: "M19 12H5M11 6l-6 6 6 6",
  check: "M5 12.5l4.5 4.5L19 7",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  external: "M14 5h5v5M19 5l-8 8M18 14v5H5V6h5",
  pen: "M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3",
  print: "M7 9V4h10v5M7 17H4v-7h16v7h-3M7 14h10v6H7z",
  download: "M12 4v11M7 10l5 5 5-5M5 20h14",
};
export function Icon({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="icon">
      <path d={paths[name]} />
    </svg>
  );
}

// Short source label for a problem, e.g. "Prep 3", "Winter 3", "HW5 #2".
export function shortSrc(p) {
  if (p.set === "fall26") return `Prep ${p.number}`;
  if (p.set === "prep") return `Winter ${p.number}`;
  return p.number === "U" ? `${p.set.toUpperCase()} ungraded` : `${p.set.toUpperCase()} #${p.number}`;
}
