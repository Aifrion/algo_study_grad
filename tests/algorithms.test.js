import test from "node:test";
import assert from "node:assert/strict";
import {
  nodes,
  baseEdges,
  exampleEdges,
  dijkstra,
  kruskal,
  reachable,
  intervals,
  schedule,
  registerDeposit,
  compressPath,
  daysUntilExam,
} from "../src/algorithms.js";
const vertices = nodes.map((n) => n.id);
test("Dijkstra distances agree with independent Bellman-Ford, including zero and unreachable edges", () => {
  for (const name of ["standard", "zero", "unreachable"]) {
    const edges = exampleEdges(name),
      frames = dijkstra(vertices, edges),
      last = frames.at(-1),
      d = Object.fromEntries(vertices.map((v) => [v, Infinity]));
    d.S = 0;
    for (let pass = 0; pass < vertices.length - 1; pass++)
      for (const e of edges) d[e.v] = Math.min(d[e.v], d[e.u] + e.w);
    assert.deepEqual(last.dist, d);
    for (const f of frames)
      for (const u of f.settled) assert.equal(f.dist[u], d[u]);
    for (const [v, u] of Object.entries(last.prev))
      assert.equal(
        last.dist[v],
        last.dist[u] + edges.find((e) => e.u === u && e.v === v).w,
      );
  }
  assert.deepEqual(dijkstra(vertices, baseEdges).at(-1).dist, {
    S: 0,
    A: 3,
    B: 2,
    C: 6,
    D: 7,
    T: 9,
  });
  assert.throws(
    () => dijkstra(vertices, [{ u: "S", v: "A", w: -1 }]),
    /nonnegative/,
  );
});
test("Kruskal matches exhaustive enumeration of all spanning trees", () => {
  let optimum = Infinity;
  for (let mask = 0; mask < 1 << baseEdges.length; mask++) {
    const selected = baseEdges.filter((_, i) => mask & (1 << i));
    if (selected.length !== vertices.length - 1) continue;
    const both = selected.flatMap((e) => [e, { ...e, u: e.v, v: e.u }]);
    if (reachable(vertices, both, -Infinity).seen.length === vertices.length)
      optimum = Math.min(
        optimum,
        selected.reduce((s, e) => s + e.w, 0),
      );
  }
  const f = kruskal(vertices, baseEdges).at(-1);
  assert.equal(f.total, optimum);
  assert.equal(f.chosen.length, 5);
  assert.equal(f.components, 1);
  assert.equal(f.rejected.length, 4);
  const disconnected = kruskal(vertices, exampleEdges("unreachable")).at(-1);
  assert.equal(disconnected.components, 2);
});
test("Threshold reduction retains exactly paths with sufficient bottleneck", () => {
  function enumerate(u, visited, bottleneck) {
    if (u === "T") return bottleneck;
    return Math.max(
      -Infinity,
      ...baseEdges
        .filter((e) => e.u === u && !visited.includes(e.v))
        .map((e) =>
          enumerate(e.v, [...visited, e.v], Math.min(bottleneck, e.w)),
        ),
    );
  }
  const optimum = enumerate("S", ["S"], Infinity);
  for (let b = 1; b <= 7; b++)
    assert.equal(
      reachable(vertices, baseEdges, b).seen.includes("T"),
      optimum >= b,
    );
  assert.equal(optimum, 3);
});
test("Earliest finish finds an optimal schedule; alternate rules expose counterexamples", () => {
  let max = 0;
  for (let mask = 0; mask < 1 << intervals.length; mask++) {
    const subset = intervals.filter((_, i) => mask & (1 << i));
    if (
      subset.every((a, i) =>
        subset.every((b, j) => i === j || a.f <= b.s || b.f <= a.s),
      )
    )
      max = Math.max(max, subset.length);
  }
  assert.equal(schedule(intervals).at(-1).chosen.length, max);
  assert.equal(max, 4);
  assert.ok(schedule(intervals, "start").at(-1).chosen.length < max);
  for (const rule of ["finish", "start", "duration"]) {
    const ids = schedule(intervals, rule).at(-1).chosen,
      chosen = intervals.filter((x) => ids.includes(x.id));
    assert.ok(
      chosen.every((a, i) =>
        chosen.every((b, j) => i === j || a.f <= b.s || b.f <= a.s),
      ),
    );
  }
});
test("Cash register actual costs telescope and remain below the amortized bound", () => {
  let actual = 0;
  for (let n = 1; n <= 1000; n++) {
    const r = registerDeposit(n);
    actual += r.actual;
    assert.ok(Math.abs(r.amortized - 10 / 9) < 1e-12);
    assert.equal(r.total, actual);
    assert.ok(actual <= (n * 10) / 9 + 1e-9);
  }
  assert.equal(registerDeposit(100).trades, 2);
  assert.equal(registerDeposit(1000).trades, 3);
});
test("Path compression preserves roots and reduces repeated traversal", () => {
  const parents = {
    A: "A",
    B: "A",
    C: "A",
    D: "C",
    E: "A",
    F: "E",
    G: "E",
    H: "G",
  };
  const first = compressPath(parents, "H");
  assert.equal(first.cost, 3);
  assert.deepEqual(first.path, ["H", "G", "E", "A"]);
  assert.equal(compressPath(first.parents, "H").cost, 1);
  for (const x of Object.keys(parents))
    assert.equal(compressPath(first.parents, x).path.at(-1), "A");
  assert.equal(parents.H, "G");
});
test("Countdown uses Los Angeles calendar dates including UTC boundary and DST", () => {
  assert.equal(daysUntilExam(new Date("2026-12-03T05:00:00Z")), 6); // Dec 2, 9 PM Pacific
  assert.equal(daysUntilExam(new Date("2026-12-08T08:01:00Z")), 0);
  assert.equal(daysUntilExam(new Date("2026-12-09T08:01:00Z")), -1);
});

import { masterCase, filesDP, maxFlowSteps } from "../src/algorithms.js";

test("master theorem cases", () => {
  assert.equal(masterCase(4, 2, 0).result, "O(n^2)");
  assert.equal(masterCase(2, 2, 1).result, "O(n^1 log n)");
  assert.equal(masterCase(1, 2, 1).case, "top-heavy");
  assert.equal(masterCase(9, 3, 0).result, "O(n^2)");
  assert.equal(masterCase(5, 3, 1).case, "bottom-heavy");
});

test("files DP matches Final A table and brute force", () => {
  const r = filesDP("ABCDEF".split(""), [["B", "C"], ["B", "D"], ["D", "F"], ["E", "F"]], 1, 3);
  assert.deepEqual(r.rows.map((x) => x.best), [0, 0, 0, 1, 2, 2, 3]);
  assert.equal(r.answer, 3);
  // brute force over all compositions on random instances
  for (let trial = 0; trial < 200; trial++) {
    const n = 1 + Math.floor(Math.random() * 7), items = "ABCDEFG".slice(0, n).split("");
    const k = 1 + Math.floor(Math.random() * 2), l = k + Math.floor(Math.random() * 3);
    const pairs = [];
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (Math.random() < 0.3) pairs.push([items[a], items[b]]);
    let best = -Infinity;
    for (let mask = 0; mask < 1 << (n - 1); mask++) {
      const cuts = [0];
      for (let i = 1; i < n; i++) if (mask & (1 << (i - 1))) cuts.push(i);
      cuts.push(n);
      let ok = true, sc = 0;
      for (let g = 0; g + 1 < cuts.length; g++) {
        const len = cuts[g + 1] - cuts[g];
        if (len < k || len > l) ok = false;
        sc += pairs.filter(([x, y]) => { const px = items.indexOf(x), py = items.indexOf(y); return px >= cuts[g] && py < cuts[g + 1] && py >= cuts[g] && px < cuts[g + 1]; }).length;
      }
      if (ok) best = Math.max(best, sc);
    }
    assert.equal(filesDP(items, pairs, k, l).answer, best);
  }
});

test("grading network has max flow 19", () => {
  const nodes = ["s", "A", "B", "C", "P1", "P2", "P3", "t"];
  const big = 99;
  const edges = [["s", "A", 10], ["s", "B", 5], ["s", "C", 6], ["A", "P1", big], ["A", "P3", big], ["B", "P2", big], ["B", "P3", big], ["C", "P1", big], ["C", "P2", big], ["C", "P3", big], ["P1", "t", 5], ["P2", "t", 6], ["P3", "t", 8]];
  const r = maxFlowSteps(nodes, edges, "s", "t");
  assert.equal(r.total, 19);
  assert.ok(r.steps.length >= 3);
});
