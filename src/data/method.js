// How to answer a CSE 202 exam question. Sources: Winter 2026 final prep sheet and Final A cover page,
// HW1–HW5 instructions and answer keys (Fall 2026), Week 8 DP slides 2–5, and the Notion Final Exam Study Guide.

export const examFacts = {
  date: "2026-12-08",
  label: "Tuesday, December 8",
  lines: [
    "This term’s prep sheet: every exam problem will be related to its problems (examples, sections or variants), and you may be asked to illustrate on examples.",
    "You may bring a handwritten blue book and the homework answer keys.",
    "Last Winter’s exam ran 3 hours; this term’s length isn’t on the sheet.",
  ],
  citing: [
    "You may cite any algorithm or data structure from Kleinberg–Tardos, lecture or homework solutions without proof, but check its preconditions on the instance you built (non-negative weights before Dijkstra).",
    "State the runtime in every size parameter of the instance you built. A graph with n² vertices and n³ edges run through Dijkstra costs O(n³ log n). A more detailed time analysis earns more credit.",
  ],
};

// The four parts every answer is built from. Used on the cover strip and the Method page.
export const procedure = [
  {
    id: "spec",
    name: "Specification",
    short: "Instance, solution format, constraints, objective",
    body: "Name every input quantity, say what an output looks like, list what makes it valid, and say what is minimized, maximized or decided. Write it before anything else: it is graded on its own and it tells you which technique fits.",
    check: "Could someone check a proposed answer using only your spec?",
  },
  {
    id: "algorithm",
    name: "Algorithm",
    short: "Pick the technique, then describe it in prose",
    body: "Recognize the shape (see the recognition table), then describe the algorithm in plain sentences at the level of the answer keys. Name standard sub-routines instead of re-deriving them, and say how the output is read off.",
    check: "Is every step something a reader could carry out, with no hidden choices?",
  },
  {
    id: "correctness",
    name: "Correctness",
    short: "The one argument your technique owes",
    body: "Each technique has a standard argument: both directions for a reduction, stays-ahead, exchange or achieves-the-bound for greedy, a complete case analysis for DP, independence of sub-problems for D&C, max-flow = min-cut and integrality for flow.",
    check: "Does the argument cover every possible solution, not just the one you found?",
  },
  {
    id: "runtime",
    name: "Runtime",
    short: "Every parameter, every phase",
    body: "Count construction, the main computation and recovering the output. Express sizes of anything you built in the original parameters and plug them into the cited bound. Write a, b, d and the case for the Master Theorem.",
    check: "Did you add preprocessing, and are all of n, m, k, ℓ, C in the answer?",
  },
];

export const templates = [
  {
    id: "spec",
    title: "Problem specification",
    when: "Every problem. The midterm cost points here, so practise it on its own.",
    steps: [
      "**Instance:** the input, with a name for every quantity (arrays, graph, weights, bounds).",
      "**Solution format:** what one candidate output looks like: a path, a subset, a partition, a matrix of values.",
      "**Constraints:** what makes a candidate valid, written with the names you just introduced.",
      "**Objective:** minimize, maximize, or “decide whether one exists”. Say what to return when nothing is valid.",
    ],
    model: "HW3 key, “Identical job assignment”: Instance t₁…tₘ > 0 and n. Solution aᵢ ≥ 0 integers. Constraint Σaᵢ = n. Objective minimize maxᵢ aᵢtᵢ.",
  },
  {
    id: "reduction",
    title: "Reduction to a known problem",
    when: "The problem becomes shortest path, BFS, matching or flow on a graph you build.",
    steps: [
      "**Algorithm:** define the instance of the known problem, how to build it, name the known algorithm (no details), and how to translate its output back.",
      "**Correctness, both directions:** every solution of the built instance maps to a solution of the original with the same value, and every original solution maps to a built one. You may use the known algorithm’s correctness.",
      "**Time:** bound vertices, edges and capacities of the built instance in the original parameters, plug them into the known runtime, then add construction and translation time.",
    ],
    model: "If you modify an algorithm instead of reducing to it, you owe a complete proof of the modified algorithm (HW2 key).",
  },
  {
    id: "greedy",
    title: "Greedy algorithm and its proof",
    when: "A local rule (earliest finish, smallest first) seems to work. Find a counterexample to the obvious wrong rules first.",
    steps: [
      "**Rule:** state exactly which choice is made, from which candidates, and what remains afterwards.",
      "**Stays ahead:** by induction, after step j greedy’s partial solution is at least as good as any solution’s (HW3 travel agency).",
      "**Exchange / modify the solution:** an optimal solution can be changed to make greedy’s first choice without getting worse, then induct on the rest (HW3 list merging).",
      "**Achieves the bound:** prove a lower bound every solution pays, then show greedy pays exactly that (HW3 candy distribution).",
      "**Implementation:** data structures and time (usually a sort plus a heap).",
    ],
    model: "Week 3 slides 26–29 give the exchange template; slides 48–52 give stays-ahead and achieves-the-bound.",
  },
  {
    id: "approx",
    title: "Approximation ratio",
    when: "The exact problem is hard (load balancing, TSP, MIS) and the question asks for a ratio.",
    steps: [
      "**Lower bound on OPT:** something every solution must pay (total work / machines, largest job, MST ≤ TSP).",
      "**Upper bound on yours:** relate your cost to the same quantities.",
      "**Ratio:** divide, and say whether you also have a tight example.",
    ],
    model: "Week 4 slides 2–7, 17–18; HW4 key #1 (MIS in degree-3 graphs, ratio 2 then 5/3).",
  },
  {
    id: "dc",
    title: "Divide and conquer",
    when: "The input splits into independent halves (or thirds) of the same shape, like a complete tree or a polynomial.",
    steps: [
      "**Split and recurse:** say what the sub-problems are and why they are independent.",
      "**Combine:** the work done after the calls, and why it gives the right answer.",
      "**Recurrence:** T(n) = aT(n/b) + O(n^d). Write a, b and d.",
      "**Master Theorem case:** a < b^d gives O(n^d); a = b^d gives O(n^d log n); a > b^d gives O(n^(log_b a)).",
      "Uneven splits (T(n/5) + T(7n/10) + O(n)) don’t fit the theorem: sum the recursion tree by levels.",
    ],
    model: "Final A, Tree rotation Q3: “If you use the Master Theorem, show the relevant parameters.”",
  },
  {
    id: "dp",
    title: "Dynamic programming in nine parts",
    when: "A recursive case analysis on one decision (the last group, the first item, the next vertex) repeats sub-problems.",
    steps: [
      "**Specification** (instance, solution, constraints, objective).",
      "**Sub-problems:** say in words what each cell means as a solution to a smaller problem. Most points are lost here.",
      "**Base cases.**",
      "**Recursion with justification:** a local, complete case analysis (“the last group has size s for some k ≤ s ≤ ℓ”).",
      "**Order:** fill so every cell’s dependencies are already computed (invert the recursion’s order).",
      "**Output:** which cell holds the answer, and how to trace back the solution.",
      "**Pseudocode.**",
      "**Runtime:** number of cells × time per cell + preprocessing.",
      "**Small example:** the filled array or matrix.",
    ],
    model: "HW5 graded instructions (points 2/5/1/5/1/1/2/2/1). Week 8 slide 5: undocumented dynamic programming is indistinguishable from nonsense.",
  },
  {
    id: "decision",
    title: "Optimization through a decision problem",
    when: "Maximize a minimum or minimize a maximum (bottleneck, least happy child).",
    steps: [
      "**Decision version** with a threshold: “can every child get happiness ≥ H?”",
      "**Monotone:** yes at H implies yes at every smaller H.",
      "**Candidates:** the optimum is one of a small set of values (edge weights, matrix entries). Sort them.",
      "**Binary search:** O(log #candidates) calls to the decision algorithm, plus the sort.",
    ],
    model: "Max-bandwidth path, HW1 Cooking, prep problem 6 (Santa Claus).",
  },
  {
    id: "flow",
    title: "Reduction to max flow",
    when: "Assign things to things with capacities on both sides, or one-to-one matching.",
    steps: [
      "**Network:** s → suppliers (their capacity), supplier → demand where allowed, demand → t (its requirement).",
      "**Claim:** feasible ⇔ max flow = total demand.",
      "**(⇒)** turn a valid assignment into a flow of that value; **(⇐)** turn a full flow into an assignment. Cite the integrality theorem when you need whole units.",
      "**Algorithm and time:** pick a flow algorithm whose bound is polynomial in the input (plain Ford–Fulkerson is O(E·F), exponential in the bit length).",
    ],
    model: "Week 9 slides 55–59 (bipartite matching) and 63–69 (patients to medical studies); prep problem 7 (Grading).",
  },
];

export const recognition = [
  { says: "A path must satisfy a running condition (visit a set, avoid repeated labels, parity)", tryThis: "Layered (product) graph: vertex = (original vertex, state)", example: "HW2 Path without repeats; flight event graph", prep: "W1" },
  { says: "Shortest path, non-negative weights", tryThis: "Dijkstra: O((V+E) log V) heap or O(V²) array", example: "Weeks 1–2 Dijkstra", prep: "W1" },
  { says: "Negative weights, arbitrage, all pairs", tryThis: "Bellman–Ford, min-plus, Floyd–Warshall", example: "Week 8 DP for shortest paths", prep: "" },
  { says: "For each i, the first later element beating A[i]", tryThis: "Right-to-left sweep with a monotone list and binary search", example: "HW2 Using data structures", prep: "W2" },
  { says: "Split vertices into two sides with must-differ / must-match edges", tryThis: "BFS 2-coloring with parity labels", example: "Bipartiteness", prep: "W3" },
  { says: "Cut a sequence into contiguous groups with size limits and a score per group", tryThis: "Prefix DP on the last group + precomputed interval scores", example: "HW5 Road trip, Trucks; weighted event scheduling", prep: "W4" },
  { says: "Complete tree, independent choice at each node", tryThis: "D&C on (subtree, aligned block) + Master Theorem", example: "Tree rotation; Master Theorem as in HW4 Cook–Toom", prep: "W5" },
  { says: "Maximize the minimum (bottleneck)", tryThis: "Monotone decision version + binary search", example: "Max-bandwidth; HW1 Cooking", prep: "W6" },
  { says: "One-to-one assignment", tryThis: "Bipartite matching via max flow", example: "Week 9 slides 56–59", prep: "W6" },
  { says: "Divisible assignment with capacities on both sides", tryThis: "Max flow s → suppliers → demands → t", example: "Week 9 medical studies, slides 63–69", prep: "W7" },
  { says: "k-th smallest, median", tryThis: "Select, O(n)", example: "Week 6", prep: "" },
  { says: "Count combinations, convolution", tryThis: "FFT polynomial multiplication", example: "HW4 sums of squares", prep: "" },
  { says: "Exponential search that repeats sub-problems", tryThis: "Backtracking → memoize → DP", example: "HW5 Interleaving; Week 6 weighted event scheduling", prep: "" },
];

export const runtimes = [
  ["BFS, DFS, connected components, 2-coloring", "O(V + E)", ""],
  ["Topological sort; shortest or longest path in a DAG", "O(V + E)", "graph must be acyclic"],
  ["Dijkstra", "O((V + E) log V) heap; O(V²) array", "weights ≥ 0"],
  ["Bellman–Ford, single source", "O(VE)", "detects negative cycles"],
  ["Bellman–Ford, all pairs (slides)", "O(V²E)", ""],
  ["Min-plus (repeated squaring)", "O(V³ log V)", ""],
  ["Floyd–Warshall", "O(V³)", "no negative cycles"],
  ["Max-bandwidth path", "O((V + E) log V)", "modified Dijkstra, or binary search + BFS"],
  ["MST: Kruskal / Prim", "O(E log V)", "union–find; heap"],
  ["Sorting; build heap; heap operation", "O(n log n); O(n); O(log n)", "comparison based"],
  ["Select / median (median of medians)", "O(n) worst case", "randomized: O(n) expected"],
  ["MergeSort", "O(n log n)", "T(n) = 2T(n/2) + O(n)"],
  ["Karatsuba", "O(n^log₂3) ≈ O(n^1.59)", "T(n) = 3T(n/2) + O(n)"],
  ["Cook–Toom, k = 3", "O(n^log₃5) ≈ O(n^1.46)", "HW4"],
  ["FFT polynomial multiplication", "O(n log n)", ""],
  ["LCS, edit-distance-style DP", "O(nm)", ""],
  ["Knapsack / subset-sum DP", "O(nC)", "pseudo-polynomial in the capacity C"],
  ["Ford–Fulkerson", "O(E · F)", "F = max-flow value; integer capacities; pseudo-polynomial"],
  ["FF with max-bandwidth augmenting paths", "O(E² log V log F)", "Week 9 slide 53"],
  ["Capacity scaling", "O(E² log C)", "Kleinberg–Tardos 7.3"],
  ["Edmonds–Karp (BFS augmenting paths)", "O(VE²)", "independent of capacities"],
  ["Bipartite matching via FF", "O(VE)", "flow value ≤ V"],
];

export const traps = [
  "Walk vs. simple path: say which one you allow. Prep problem 1’s Final A answer revisits A.",
  "Dijkstra needs every weight ≥ 0 on the graph you built. Say you checked.",
  "BFS breaks on 0-weight edges. Move the state change onto a real edge or use 0-1 BFS.",
  "In a 3-ary tree rotation, compute the 9 child/block values once. Recomputing per order gives 18T(n/3).",
  "Plain Ford–Fulkerson is not polynomial in the bit length ℓ. Name a polynomial flow algorithm.",
  "Cut recognition: vertices may sit outside A ∪ B unless the problem says otherwise.",
  "In a right-to-left sweep, query before you insert position i.",
  "DP sub-problems: describe what the cell means in words, not just its formula.",
  "Runtime: add preprocessing and output recovery, and keep every size parameter.",
  "State every assumption you make (ties, empty groups, which version of a problem).",
];

export const blueBook = [
  "Buy a blue book (Monday). Until then, keep notes digitally and copy them in on Monday and Tuesday.",
  "One page per prep problem on this term’s sheet: spec, the algorithm in ≤ 5 lines, the key correctness sentence, runtime in every parameter, the example worked by hand, and a “what changes if…” list.",
  "Your homework answer keys (allowed in the exam): tab the ones each prep problem builds on.",
  "The runtime cheat sheet and the Master Theorem’s three cases.",
  "The templates: reduction (3 parts, both directions), DP (9 parts), decision → optimization (4 steps), flow (network + both directions).",
  "Flow facts: max-flow = min-cut; integrality theorem; FF terminates on integer capacities but is pseudo-polynomial.",
  "The trap list.",
];

// Day-by-day plan from today to the exam (dates are this term’s).
export const plan = [
  { day: "Thu 12/3", focus: "Prep 1 (path through U at most k times): finish the “at least one” floors write-up, then extend it. Then prep 8 (funding). Take notes digitally. If stuck on the technique, read Winter 1 and Winter 7.", done: "Both write-ups in your notes, with the sheet’s example illustrated." },
  { day: "Fri 12/4", focus: "Prep 2 (successor in window) and prep 6 (list coloring). If stuck, read Winter 2 and Winter 4.", done: "You can run both on the sheet’s examples from your notes alone." },
  { day: "Sat 12/5", focus: "Bookmarks 1–3 (prep 3, 4, 5): DP, greedy proof, decision + binary search. If stuck, read Winter 4 and Winter 6.", done: "Three write-ups, each illustrated on the same small instance." },
  { day: "Sun 12/6", focus: "Prep 7 (lunchbox): NP-hardness and the approximation ratio. Then a pass over all eight on new small examples and “what changes if…” variants.", done: "Every part attempted; weak parts listed." },
  { day: "Mon 12/7", focus: "Buy a blue book. Copy your notes in by hand, one page per prep problem (see the checklist on the cheat sheet). Redo weak parts; tab the homework answer keys.", done: "All eight problems in the blue book." },
  { day: "Tue 12/8", focus: "Before the exam: add the runtime table, Master Theorem, templates and traps to the blue book, then read it through once. Exam.", done: "" },
];

// Grouped runtimes for this term's prep problems (shown first on the cheat sheet).
export const examRuntimeGroups = [
  {
    title: "Graphs",
    head: ["Algorithm", "Time", "Space", "Precondition / note"],
    rows: [
      ["BFS, DFS, connected components, 2-coloring", "O(V + E)", "O(V + E)", "BFS gives shortest paths only if every edge has weight 1"],
      ["Dijkstra, binary heap", "O((V + E) log V)", "O(V + E)", "all weights ≥ 0"],
      ["Dijkstra, array", "O(V²)", "O(V + E)", "better for dense graphs"],
      ["Bellman–Ford", "O(VE)", "O(V)", "negative weights OK; detects negative cycles"],
      ["Shortest path in a DAG", "O(V + E)", "O(V + E)", "topological order"],
      ["Building a graph", "O(V + E) of the built graph", "O(V + E)", "add this to the algorithm’s time"],
    ],
  },
  {
    title: "Data structures",
    head: ["Operation", "Time"],
    rows: [
      ["Sort n items", "O(n log n)"],
      ["Binary search in a sorted array", "O(log n)"],
      ["Heap: insert, delete-min, decrease-key", "O(log n)"],
      ["Build a heap", "O(n)"],
      ["Balanced BST of size s: insert, delete, find, successor (smallest key > x)", "O(log s)"],
      ["Hash table: insert, lookup", "O(1) expected"],
    ],
  },
  {
    title: "Flow and matching",
    note: "Kleinberg–Tardos chapter 7; the prep sheet points you to its summary.",
    head: ["Algorithm", "Time", "Note"],
    rows: [
      ["Ford–Fulkerson", "O(E · F), F = max flow value", "integer capacities; pseudo-polynomial"],
      ["Edmonds–Karp (BFS augmenting paths)", "O(VE²)", "doesn’t depend on capacities; works with real capacities"],
      ["Capacity scaling", "O(E² log C), C = max capacity", "integer capacities"],
      ["Preflow–push", "O(V³)", ""],
      ["Bipartite matching via flow", "O(VE)", "flow value ≤ V"],
    ],
  },
  {
    title: "DP and search",
    head: ["Pattern", "Time"],
    rows: [
      ["Any DP", "(# cells) × (work per cell) + preprocessing"],
      ["Decision version + binary search over a range [0, R]", "O(log R) × (cost of one decision)"],
      ["Binary search over N sorted candidate values", "O(N log N) to sort + O(log N) decisions"],
      ["Greedy with a sort", "O(n log n) + the scan"],
    ],
  },
];

export const logFacts = [
  "log(ab) = log a + log b",
  "If k ≤ V, then log(kV) ≤ log(V²) = 2 log V, which is O(log V).",
  "log(n²) = 2 log n = O(log n)",
  "State the runtime in every size parameter: O(k(V + E) log V) earns more credit than a simplified bound.",
];
