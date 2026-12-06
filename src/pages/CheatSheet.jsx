import React from "react";
import { Table, Icon, Rich } from "../ui";
import { runtimes, traps, blueBook, templates, examRuntimeGroups, logFacts } from "../data/method";

export function CheatSheet() {
  const dp = templates.find((t) => t.id === "dp");
  const red = templates.find((t) => t.id === "reduction");
  const dec = templates.find((t) => t.id === "decision");
  return (
    <article className="sheet reading cheat">
      <header className="page-opener">
      <h1>Cheat sheet</h1>
      <p className="lede">The facts worth copying into your blue book. Prints on its own without the navigation.</p>
      </header>
      <p><button className="button button-quiet" onClick={() => window.print()}><Icon name="print" size={16} /> Print this page</button></p>

      <section>
        <h2>Runtimes for this term’s prep problems</h2>
        <p>V and E are the vertices and edges of the graph you actually run on, which may be a graph you built.</p>
        {examRuntimeGroups.map((g) => (
          <div key={g.title} className="runtime-group" data-space={g.head.includes("Space") || undefined}>
            <h3>{g.title}</h3>
            {g.note && <p>{g.note}</p>}
            <Table head={g.head} rows={g.rows.map((r) => r.map((c) => c || "—"))} caption={g.title + " runtimes"} />
          </div>
        ))}
        <h3>Log facts</h3>
        <ul>{logFacts.map((f) => <li key={f}>{f}</li>)}</ul>
      </section>

      <section>
        <h2>Every time you can cite</h2>
        <p>V and E are the vertices and edges of the graph you actually run on.</p>
        <Table head={["Algorithm", "Time", "Precondition / note"]} rows={runtimes.map((r) => [r[0], r[1], r[2] || "—"])} caption="Runtime cheat sheet" />
      </section>

      <section>
        <h2>Master Theorem</h2>
        <p className="formula">T(n) = aT(n/b) + O(n^d)</p>
        <Table
          head={["Case", "Condition", "T(n)"]}
          rows={[["Top-heavy", "a < b^d", "O(n^d)"], ["Balanced", "a = b^d", "O(n^d log n)"], ["Bottom-heavy", "a > b^d", "O(n^(log_b a))"]]}
          caption="Master Theorem cases"
        />
        <p>Uneven splits such as T(n/5) + T(7n/10) + O(n) don’t fit: sum the recursion tree level by level.</p>
      </section>

      <section className="cheat-cols">
        <div>
          <h2>Reduction: 3 parts</h2>
          <ol>{red.steps.map((s) => <li key={s}><Rich text={s} /></li>)}</ol>
        </div>
        <div>
          <h2>Decision → optimization</h2>
          <ol>{dec.steps.map((s) => <li key={s}><Rich text={s} /></li>)}</ol>
        </div>
      </section>

      <section>
        <h2>DP: 9 parts</h2>
        <ol className="dp-parts">{dp.steps.map((s) => <li key={s}><Rich text={s} /></li>)}</ol>
      </section>

      <section>
        <h2>Flow facts</h2>
        <ul>
          <li>Max flow = min cut. When Ford–Fulkerson stops, the vertices reachable from s in the residual graph give a cut of the same capacity.</li>
          <li>Integrality: with integer capacities some max flow is integral.</li>
          <li>Ford–Fulkerson terminates on integer capacities in O(E·F), which is pseudo-polynomial. Edmonds–Karp is O(VE²).</li>
        </ul>
      </section>

      <section>
        <h2>Traps</h2>
        <ul className="trap-list">{traps.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>

      <section>
        <h2>Blue-book checklist</h2>
        <p>Write these in by hand on Monday and Tuesday, from your notes.</p>
        <ul className="checklist">{blueBook.map((b) => <li key={b}>{b}</li>)}</ul>
      </section>
    </article>
  );
}
