import React, { useMemo, useState } from "react";
import { masterCase, levelWork, filesDP, maxFlowSteps } from "./algorithms";

// ───────────── Master Theorem ─────────────
const presets = [
  ["MergeSort", 2, 2, 1],
  ["Karatsuba", 3, 2, 1],
  ["Tree rotation", 4, 2, 0],
  ["3-ary rotation", 9, 3, 0],
  ["3-ary, recomputed", 18, 3, 0],
  ["Cook–Toom k = 3", 5, 3, 1],
  ["Binary search", 1, 2, 0],
];
export function MasterLab() {
  const [a, setA] = useState(4), [b, setB] = useState(2), [d, setD] = useState(0);
  const r = masterCase(a, b, d);
  const lv = levelWork(a, b, d, 6);
  const max = Math.max(...lv.map((x) => x.ratio));
  const bd = b ** d;
  return (
    <div className="lab">
      <div className="lab-controls-row">
        <NumberField label="a (calls)" value={a} min={1} max={27} onChange={setA} />
        <NumberField label="b (shrink)" value={b} min={2} max={6} onChange={setB} />
        <NumberField label="d (combine n^d)" value={d} min={0} max={3} onChange={setD} />
      </div>
      <div className="preset-row" role="group" aria-label="Examples">
        {presets.map(([n, pa, pb, pd]) => (
          <button key={n} className="chip" aria-pressed={a === pa && b === pb && d === pd} onClick={() => { setA(pa); setB(pb); setD(pd); }}>{n}</button>
        ))}
      </div>
      <p className="formula">T(n) = {a === 1 ? "" : a}T(n/{b}) + {d === 0 ? "O(1)" : d === 1 ? "O(n)" : <>O(n<sup>{d}</sup>)</>}</p>
      <p className="lab-verdict">
        a = {a} {a < bd ? "<" : a === bd ? "=" : ">"} b<sup>d</sup> = {bd}: <strong>{r.case}</strong>, so T(n) = <strong><Big o={r.result} /></strong>
        {r.case === "bottom-heavy" && !Number.isInteger(+r.crit.toFixed(6)) && <> (log<sub>{b}</sub> {a} ≈ {r.crit.toFixed(3)})</>}
      </p>
      <figure className="levels">
        <figcaption>Work per level of the recursion tree, relative to the top: each level is a / b<sup>d</sup> = {(a / bd).toFixed(2)} times the one above.</figcaption>
        {lv.map((x) => (
          <div className="level" key={x.level}>
            <span className="level-name">Level {x.level} · {x.calls.toLocaleString()} {x.calls === 1 ? "call" : "calls"}</span>
            <span className="level-bar"><span style={{ width: `${Math.max(1.5, (x.ratio / max) * 100)}%` }} /></span>
            <span className="level-val">×{x.ratio < 10 ? +x.ratio.toFixed(2) : Math.round(x.ratio).toLocaleString()}</span>
          </div>
        ))}
      </figure>
      <p className="lab-note">{r.case === "top-heavy" ? <>Levels shrink geometrically, so the top level’s n<sup>d</sup> dominates.</> : r.case === "balanced" ? <>Every level costs the same, and there are log<sub>b</sub> n levels.</> : <>Levels grow geometrically, so the leaves dominate: there are a<sup>log<sub>b</sub> n</sup> = n<sup>log<sub>b</sub> a</sup> of them.</>}</p>
    </div>
  );
}
function Big({ o }) {
  // render "O(n^2.32 log n)" with a superscript exponent
  const m = o.match(/^O\(n\^([\d.]+)(.*)\)$/);
  if (!m) return o;
  return <>O(n{m[1] === "1" ? "" : <sup>{m[1]}</sup>}{m[2]})</>;
}
function NumberField({ label, value, min, max, onChange }) {
  return (
    <label className="num-field">
      <span>{label}</span>
      <input type="number" inputMode="numeric" min={min} max={max} value={value} onChange={(e) => { const v = Math.round(+e.target.value); if (v >= min && v <= max) onChange(v); }} />
    </label>
  );
}

// ───────────── Files DP (prep problem 4) ─────────────
const ITEMS = "ABCDEF".split("");
const PAIRS = [["B", "C"], ["B", "D"], ["D", "F"], ["E", "F"]];
export function DPLab() {
  const [k, setK] = useState(1), [l, setL] = useState(3), [j, setJ] = useState(0);
  const r = useMemo(() => filesDP(ITEMS, PAIRS, k, l), [k, l]);
  const fmt = (v) => (v === -Infinity ? "−∞" : v);
  const cur = r.rows[j];
  return (
    <div className="lab">
      <p className="lab-note">Files A–F, pairs {PAIRS.map((p) => p.join("")).join(", ")}. OPT[j] = best over the size s of the last group of OPT[j − s] + in(last group).</p>
      <div className="lab-controls-row">
        <label className="num-field"><span>k (min group)</span>
          <select value={k} onChange={(e) => { setK(+e.target.value); setJ(0); }}>{[1, 2, 3].map((v) => <option key={v} disabled={v > l}>{v}</option>)}</select>
        </label>
        <label className="num-field"><span>ℓ (max group)</span>
          <select value={l} onChange={(e) => { setL(+e.target.value); setJ(0); }}>{[1, 2, 3, 4].map((v) => <option key={v} disabled={v < k}>{v}</option>)}</select>
        </label>
      </div>
      <div className="table-wrap" tabIndex={0} role="region" aria-label="DP table">
        <table className="dp-table">
          <thead>
            <tr><th scope="col">j</th><th scope="col">Prefix</th>{Array.from({ length: l }, (_, s) => <th key={s} scope="col">Last = {s + 1}</th>)}<th scope="col">OPT[j]</th></tr>
          </thead>
          <tbody>
            {r.rows.map((row) => (
              <tr key={row.j} data-filled={row.j <= j || undefined} aria-current={row.j === j ? "step" : undefined}>
                <th scope="row">{row.j}</th>
                <td>{row.j === 0 ? "—" : ITEMS.slice(0, row.j).join("")}</td>
                {Array.from({ length: l }, (_, s) => {
                  const c = row.cands[s];
                  if (row.j > j) return <td key={s} />;
                  return <td key={s} data-best={c && c.s === row.arg || undefined}>{c ? `${fmt(c.prev)} + ${c.score} = ${fmt(c.total)}` : "—"}</td>;
                })}
                <td className="dp-opt">{row.j <= j ? fmt(row.best) : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="button-row">
        <button className="button button-quiet" disabled={j === 0} onClick={() => setJ(j - 1)}>Back</button>
        <button className="button" disabled={j === ITEMS.length} onClick={() => setJ(j + 1)}>Fill row {Math.min(j + 1, ITEMS.length)}</button>
        <button className="button button-quiet" onClick={() => setJ(ITEMS.length)}>Fill all</button>
      </div>
      <p className="lab-verdict" role="status">
        {j < ITEMS.length
          ? j === 0 ? "OPT[0] = 0: the empty prefix needs no groups." : `Row ${j}: the best last group is ${cur.arg ? ITEMS.slice(j - cur.arg, j).join("") : "none (no valid partition)"}.`
          : r.answer === -Infinity ? "No valid partition exists with these bounds." : <>Answer OPT[6] = <strong>{r.answer}</strong>; trace back: {r.groups.map((g) => `{${g.split("").join(", ")}}`).join(" ")}.</>}
      </p>
    </div>
  );
}

// ───────────── Max flow (prep problem 7) ─────────────
const NODES = ["s", "A", "B", "C", "P1", "P2", "P3", "t"];
const BIG = 99;
const EDGES = [["s", "A", 10], ["s", "B", 5], ["s", "C", 6], ["A", "P1", BIG], ["A", "P3", BIG], ["B", "P2", BIG], ["B", "P3", BIG], ["C", "P1", BIG], ["C", "P2", BIG], ["C", "P3", BIG], ["P1", "t", 5], ["P2", "t", 6], ["P3", "t", 8]];
const LABEL_T = { "A>P1": 0.5, "A>P3": 0.22, "B>P2": 0.5, "B>P3": 0.7, "C>P1": 0.22, "C>P2": 0.72, "C>P3": 0.5 };
const POS = { s: [40, 130], A: [190, 50], B: [190, 130], C: [190, 210], P1: [380, 50], P2: [380, 130], P3: [380, 210], t: [530, 130] };
export function FlowLab() {
  const run = useMemo(() => maxFlowSteps(NODES, EDGES, "s", "t"), []);
  const [i, setI] = useState(0);
  const step = run.steps[i - 1];
  const flow = step ? step.flow : {};
  const onPath = new Set();
  if (step) for (let x = 0; x + 1 < step.path.length; x++) onPath.add(step.path[x] + ">" + step.path[x + 1]);
  const finished = i === run.steps.length;
  return (
    <div className="lab">
      <p className="lab-note">IAs A (10 h; P1, P3), B (5 h; P2, P3), C (6 h; all). Problems need 5, 6, 8 hours. Edges show flow / capacity (∞ between IAs and problems). Each step augments along a shortest path in the residual graph.</p>
      <svg className="flow-svg" viewBox="0 0 570 260" role="img" aria-label={`Flow network after ${i} augmentations, total flow ${step ? step.total : 0}`}>
        <defs>
          <marker id="fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" /></marker>
        </defs>
        {EDGES.map(([u, v, c]) => {
          const [x1, y1] = POS[u], [x2, y2] = POS[v];
          const k = u + ">" + v, f = flow[k] || 0;
          const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ox = (dx / len) * 22, oy = (dy / len) * 22;
          const tt = LABEL_T[u + ">" + v] ?? 0.5, mx = x1 + dx * tt, my = y1 + dy * tt;
          return (
            <g key={k} className="flow-edge" data-path={onPath.has(k) || undefined} data-full={(c !== BIG && f === c) || undefined}>
              <line x1={x1 + ox} y1={y1 + oy} x2={x2 - ox} y2={y2 - oy} markerEnd="url(#fa)" />
              <text x={mx} y={my - 5} textAnchor="middle">{f}/{c === BIG ? "∞" : c}</text>
            </g>
          );
        })}
        {NODES.map((n) => (
          <g key={n} className="flow-node" data-cut={finished && run.minCut.includes(n) || undefined}>
            <circle cx={POS[n][0]} cy={POS[n][1]} r="20" />
            <text x={POS[n][0]} y={POS[n][1] + 5} textAnchor="middle">{n}</text>
          </g>
        ))}
      </svg>
      <div className="button-row">
        <button className="button button-quiet" disabled={i === 0} onClick={() => setI(i - 1)}>Back</button>
        <button className="button" disabled={finished} onClick={() => setI(i + 1)}>Augment</button>
        <button className="button button-quiet" onClick={() => setI(0)}>Reset</button>
      </div>
      <p className="lab-verdict" role="status">
        {i === 0 && "Flow 0. Press Augment to find a path in the residual graph."}
        {step && !finished && <>Path {step.path.join(" → ")}, bottleneck {step.bottleneck}. Total flow {step.total}.</>}
        {finished && <>No augmenting path is left. Max flow = <strong>{run.total}</strong> = 5 + 6 + 8, so every problem is fully graded: feasible. The vertices still reachable from s (shaded) form a min cut of capacity {run.total}.</>}
      </p>
    </div>
  );
}
