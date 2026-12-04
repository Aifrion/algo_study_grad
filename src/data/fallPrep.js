// This term's final prep problems (Fall 2026 prep sheet). Deliberately no model answers:
// each part has hints that open one at a time and a checklist of what a full answer must contain.

const SPEC_CHECK = [
  "Instance: every input quantity has a name.",
  "Solution format: what one candidate output looks like.",
  "Constraints: written with the names you introduced.",
  "Objective: min / max / decide, and what to return when nothing is valid.",
];

export const fallProblems = [
  {
    id: "f1",
    set: "fall26",
    number: "1",
    title: "Path that visits U at most k times",
    topics: ["graphsearch", "dijkstra"],
    statement: [
      "Directed G = (V, E) with positive edge weights, a source s, a target t, a subset U ⊂ V and an integer 1 ≤ k ≤ |V|. Find the length of the shortest path from s to t that passes through at most k vertices u ∈ U, or return “Infinity” if none exists.",
      "Prof’s best: O(k(|E| + |V|) log |V|) and O(k|V|²).",
    ],
    parts: [
      {
        key: "spec", title: "Specification",
        ask: "Spec it. Decide what “passes through at most k vertices of U” counts when the walk revisits a vertex.",
        hints: [
          "Same walk-vs-simple-path question as last Winter’s version. Which reading makes the prof’s runtimes possible?",
          "Counting distinct U-vertices would mean remembering which ones you’ve seen. Counting visits only needs a number. State your convention, and say whether s and t count when they’re in U.",
        ],
        checklist: SPEC_CHECK,
      },
      {
        key: "algorithm", title: "Approach",
        ask: "Give a high-level approach using a graph you build and a standard algorithm.",
        hints: [
          "Your floors from the “at least one” version: what does a walk need to remember now?",
          "If the floor number means “U-visits so far”, how many floors do you need, and when exactly does a walk move up?",
          "Where can a valid walk end: one specific floor, or any of several? How do you read the answer off?",
        ],
        checklist: ["Vertices of G′ and what each one means.", "Edges of G′ with weights, including how floors change.", "Start vertex and target vertex or vertices.", "How the final number (or Infinity) is read off."],
      },
      {
        key: "correctness", title: "Correctness",
        ask: "Prove both directions of the correspondence between G′ and G.",
        hints: [
          "A path in G′ projects to a walk in G by forgetting the floor. Why does the floor it ends on bound the number of U-visits?",
          "Lifting: given a walk in G with ≤ k U-visits, which floor is it on after each step, and does it ever need a floor above k?",
        ],
        checklist: ["G′ → G: same length, and the constraint holds.", "G → G′: every valid walk lifts with the same length.", "Dijkstra’s precondition checked on G′ (weights ≥ 0)."],
      },
      {
        key: "runtime", title: "Time (both of the prof’s bounds)",
        ask: "Show O(k(|E| + |V|) log |V|), then O(k|V|²).",
        hints: [
          "Count the vertices and edges of G′ in k, |V|, |E| and plug into heap Dijkstra.",
          "Array Dijkstra on all of G′ costs O((k|V|)²), too much. Edges never go down a floor. Could you finish one floor before starting the next?",
        ],
        checklist: ["|V′| and |E′| in k, |V|, |E|.", "Heap bound, with construction added.", "The O(k|V|²) route and why it’s still correct."],
      },
      {
        key: "example", title: "Illustrate",
        ask: "Make up a 5–6 vertex graph where the cheapest s–t walk visits two U-vertices, and run your algorithm with k = 1.",
        hints: ["Give a slightly longer route that visits only one U-vertex, so k = 1 changes the answer."],
        checklist: ["The graph G′ (or the floors you actually reach) drawn.", "Distances in the order Dijkstra finalizes them.", "The answer, and the walk in G it corresponds to."],
      },
      {
        key: "variant", title: "Variants",
        ask: "What changes for “exactly k” or “at least k”? What if the graph is unweighted?",
        hints: ["“At least k”: once you have k, does the count need to keep growing?", "Unweighted: does your G′ have any weight-0 edges that would break BFS?"],
        checklist: ["Number of floors and the target for each variant.", "Runtime for each."],
      },
    ],
  },
  {
    id: "f2",
    set: "fall26",
    number: "2",
    title: "Successor in window",
    topics: ["graphsearch"],
    statement: [
      "Arrays A[1..n] (sorted) and B[1..n] (not sorted), and 1 ≤ k ≤ n. For each i, SIW[i] is the position j with the smallest value B[j] such that A[i] < B[j] and i ≤ j ≤ i + k − 1, or −1 if there is none. Return SIW[1..n].",
      "Example: A = (2, 4, 5, 7, 10), B = (8, 3, 6, 9, 4), k = 3 gives (2, 3, 3, 4, −1). Must be o(kn); prof’s best O(n log k).",
    ],
    parts: [
      { key: "spec", title: "Specification", ask: "Spec it. Note that the output is positions, not values.", hints: ["What should happen if two positions in the window have the same value?"], checklist: SPEC_CHECK },
      {
        key: "algorithm", title: "Algorithm",
        ask: "Describe an O(n log k) algorithm.",
        hints: [
          "For one i, you need: among the values in the window, the smallest one greater than A[i]. Which data structure answers “smallest key > x” in logarithmic time?",
          "Moving from i to i + 1, how does the window change? Which operations does the structure need, and how large does it ever get?",
          "Store (value, position) pairs so you can return j and break ties.",
        ],
        checklist: ["The structure and its operations.", "The exact order of insert / delete / query for each i.", "What is returned for an empty answer."],
      },
      { key: "correctness", title: "Correctness", ask: "Why is each SIW[i] right?", hints: ["State the invariant: just before answering i, the structure holds exactly which pairs?"], checklist: ["Invariant stated.", "It holds initially and after each slide.", "Query returns the minimum value above A[i] within the window."] },
      { key: "runtime", title: "Time", ask: "Analyse the time.", hints: ["How many inserts, deletes and queries in total, and on a structure of what size?"], checklist: ["Operation count.", "Cost per operation in k, not n.", "Total O(n log k)."] },
      { key: "example", title: "Illustrate", ask: "Run it on the example.", hints: ["Write the window’s contents before each query."], checklist: ["Window contents for i = 1..5.", "Each query result.", "Output (2, 3, 3, 4, −1)."] },
      { key: "variant", title: "Think about it", ask: "Why might the prof tell you A is sorted? Does your algorithm need it? What if the window had no upper end (j ≥ i only)?", hints: ["Compare with last Winter’s “first later larger” problem."], checklist: ["An answer for both questions, with a runtime for the variant."] },
    ],
  },
  {
    id: "f3",
    set: "fall26",
    number: "3",
    title: "Bookmarks: maximize pages covered",
    topics: ["dp"],
    statement: [
      "A textbook has P pages and you have k bookmarks. You want to find pages p₁, …, p_n quickly; a page is found quickly if it is within L pages of a bookmarked page. Place the bookmarks to maximize the number of pᵢ you can find quickly.",
      "First give a precise formulation (instance, solution, constraints, objective), then an efficient algorithm.",
    ],
    parts: [
      { key: "spec", title: "Specification", ask: "Formulate it precisely.", hints: ["A solution is a set of bookmark positions. Write “found quickly” as an inequality.", "The sheet says “ordered list”: say whether you assume p₁ < … < p_n, and whether bookmarks must be on pages 1..P."], checklist: SPEC_CHECK },
      {
        key: "algorithm", title: "Algorithm",
        ask: "Give an efficient algorithm.",
        hints: [
          "A bookmark at b covers the window [b − L, b + L]. Can you slide every bookmark so its window starts exactly at some requested page, without covering fewer pages?",
          "Case on the first requested page p_j: either no bookmark covers it, or a bookmark’s window starts at it. What remains in each case?",
          "Sub-problem: the most pages among p_j, …, p_n you can cover with b bookmarks.",
        ],
        checklist: ["Sub-problems in words.", "Base cases.", "Recursion with the case analysis.", "Order, output, trace-back."],
      },
      { key: "correctness", title: "Correctness", ask: "Justify the recursion.", hints: ["Two things to argue: the sliding (normalization) step loses nothing, and the two cases cover every solution."], checklist: ["Normalization lemma.", "Complete case analysis."] },
      { key: "runtime", title: "Time", ask: "Analyse the time.", hints: ["You’ll need, for each j, the first requested page past p_j + 2L. How fast can you get all of those?"], checklist: ["Cells × work per cell.", "Preprocessing for the “next page” pointers.", "Time in n and k (and not in P)."] },
      { key: "example", title: "Illustrate", ask: "Pages 3, 5, 9, 14, 15, 22, L = 2, k = 2: fill your table.", hints: ["Which pages does a window starting at each pᵢ cover?"], checklist: ["The filled table.", "The bookmark positions found."] },
    ],
  },
  {
    id: "f4",
    set: "fall26",
    number: "4",
    title: "Bookmarks part 2: fewest bookmarks to cover all",
    topics: ["greedy"],
    statement: ["As in Bookmarks, but you must be able to find every page quickly and may buy extra bookmarks. Minimize the number of bookmarks."],
    parts: [
      { key: "spec", title: "Specification", ask: "Spec it.", hints: ["The objective changed and so did the constraint. Which is which now?"], checklist: SPEC_CHECK },
      { key: "algorithm", title: "Algorithm", ask: "Give an efficient algorithm.", hints: ["Look at the first page that still needs covering. Where should a bookmark that covers it go to help later pages the most?"], checklist: ["The greedy rule stated exactly.", "What happens after each placement."] },
      { key: "correctness", title: "Proof", ask: "Prove it optimal.", hints: ["Which pattern fits: stays ahead, exchange, or achieves the bound?", "Stays ahead: after greedy’s j-th bookmark, compare the last page it has covered with any solution’s first j bookmarks."], checklist: ["The lemma stated precisely.", "Induction base and step.", "Why it implies the minimum count."] },
      { key: "runtime", title: "Time", ask: "Analyse the time.", hints: ["The pages are already in order."], checklist: ["Time in n."] },
      { key: "example", title: "Illustrate", ask: "Pages 3, 5, 9, 14, 15, 22 with L = 2.", hints: [], checklist: ["Bookmark positions and the count."] },
    ],
  },
  {
    id: "f5",
    set: "fall26",
    number: "5",
    title: "Bookmarks part 3: smallest L",
    topics: ["greedy"],
    statement: ["As in Bookmarks, but k is fixed and you want the minimum L such that every requested page is within L of a bookmark."],
    parts: [
      { key: "spec", title: "Specification", ask: "Spec it.", hints: ["L is now the output, not part of the instance."], checklist: SPEC_CHECK },
      {
        key: "algorithm", title: "Algorithm",
        ask: "Give an efficient algorithm.",
        hints: [
          "Turn it into a yes/no question for a given L. Which earlier part already answers that question?",
          "Is the answer monotone in L? Then which values can the optimum take, and how do you search them?",
        ],
        checklist: ["Decision version.", "Monotonicity.", "Search space for L.", "The search procedure."],
      },
      { key: "correctness", title: "Correctness", ask: "Why does the search find the minimum?", hints: ["This is the decision → optimization template from the method page."], checklist: ["Monotonicity proved.", "The optimum lies in your search space."] },
      { key: "runtime", title: "Time", ask: "Analyse the time, in every parameter.", hints: ["Number of decision calls × cost of one call. Does your search depend on P?"], checklist: ["Total time with n and P (or n alone if you search candidate values)."] },
    ],
  },
  {
    id: "f6",
    set: "fall26",
    number: "6",
    title: "List coloring a line up to distance 2",
    topics: ["dp", "backtracking"],
    statement: [
      "Vertices u₁…u_n, where uᵢ is adjacent to u_{i−2}, u_{i−1}, u_{i+1}, u_{i+2} (those that exist). Each uᵢ has a list Lᵢ of allowed colors from {1..m}. Choose Cᵢ ∈ Lᵢ with Cᵢ ≠ Cⱼ whenever 1 ≤ |i − j| ≤ 2. Return whether such a coloring exists.",
      "Example: L₁ = {1}, L₂ = {1, 2}, L₃ = {1, 2, 3}, L₄ = {2, 3} gives False; with L₄ = {1, 3} it’s True.",
    ],
    parts: [
      { key: "spec", title: "Specification", ask: "Spec it.", hints: [], checklist: SPEC_CHECK },
      {
        key: "sub", title: "Sub-problems",
        ask: "Define the sub-problems.",
        hints: [
          "Pick colors left to right. When choosing C_{i+1}, which earlier choices can it conflict with?",
          "So what must a sub-problem remember about the past? Define a Boolean table indexed by that.",
        ],
        checklist: ["The table and what one cell means, in words.", "Index ranges."],
      },
      { key: "base", title: "Base case and recursion", ask: "Give base cases and the recursion, with justification.", hints: ["Case on the color of the next vertex."], checklist: ["Base cases.", "Recursion.", "Why it covers every coloring."] },
      { key: "order", title: "Order, output, pseudocode", ask: "Finish the DP write-up.", hints: [], checklist: ["Order of evaluation.", "Where the answer is.", "Short pseudocode."] },
      { key: "runtime", title: "Time", ask: "Analyse the time.", hints: ["Express it in n and ℓ = max |Lᵢ| (or m). Count cells and work per cell."], checklist: ["Cells × work per cell.", "Time in n and ℓ."] },
      { key: "example", title: "Illustrate", ask: "Fill your table on both versions of the example.", hints: [], checklist: ["Both tables.", "False, then True."] },
      { key: "variant", title: "Variant", ask: "What changes for distance 3?", hints: [], checklist: ["New state and runtime."] },
    ],
  },
  {
    id: "f7",
    set: "fall26",
    number: "7",
    title: "Max minimum lunchbox",
    topics: ["approx"],
    statement: [
      "n treats with positive sizes s₁…s_n go into k lunchboxes (1 ≤ k ≤ n). Maximize the total in the least-filled lunchbox.",
      "First show that solving it exactly is NP-hard by relating it to an NP-hard problem from class, then give the best approximation algorithm you can.",
    ],
    parts: [
      { key: "spec", title: "Specification", ask: "Spec it.", hints: [], checklist: SPEC_CHECK },
      {
        key: "hard", title: "NP-hardness",
        ask: "Relate it to an NP-hard problem you studied.",
        hints: ["Which NP-hard problem from class is about splitting numbers evenly? Try k = 2.", "Show: for k = 2, the max-min equals (total)/2 exactly when that problem’s answer is yes."],
        checklist: ["The known NP-hard problem named.", "The reduction direction is right (known problem → lunchbox).", "Both directions of the equivalence."],
      },
      {
        key: "algorithm", title: "Approximation algorithm",
        ask: "Give a greedy approximation.",
        hints: ["Reuse Week 4 load balancing: which rule, and in which order of treats?", "Watch out for one huge treat. What does it do to OPT, and can you set it aside in its own box?"],
        checklist: ["The rule and order.", "How very large treats are handled."],
      },
      {
        key: "ratio", title: "Ratio and proof",
        ask: "Prove an approximation ratio.",
        hints: ["Upper bounds on OPT: the least-filled box can’t exceed total / k. What else?", "Lower-bound your least-filled box: when it was last the smallest, how did it compare to the others?"],
        checklist: ["Upper bound on OPT.", "Lower bound on your solution.", "The ratio, and an example showing how close it is to tight."],
      },
      { key: "runtime", title: "Time", ask: "Analyse the time.", hints: [], checklist: ["Sort + heap operations in n and k."] },
    ],
  },
  {
    id: "f8",
    set: "fall26",
    number: "8",
    title: "Funding your research",
    topics: ["flow"],
    statement: [
      "A PI has n funding sources with amounts F₁…F_n and m expense categories needing E₁…E_m. Source i may only be used for the categories in Sᵢ, split arbitrarily among them. Decide whether the project can be fully funded.",
      "Example: NSF $40K (GRTF, Travel), NIH $50K (Summer, Travel); GRTF needs $30K, Summer $40K, Travel $20K. Feasible: NSF → GRTF, NIH → Summer, Travel split.",
    ],
    parts: [
      { key: "spec", title: "Specification", ask: "Spec it.", hints: ["A solution is how much of each source goes to each category."], checklist: SPEC_CHECK },
      { key: "algorithm", title: "Algorithm", ask: "Give an efficient algorithm.", hints: ["This has the same shape as last Winter’s Grading problem.", "Who supplies, who demands, what are the capacities, and what flow value means “funded”?"], checklist: ["The network: vertices, edges, capacities.", "The claim: feasible ⇔ max flow = ?"] },
      { key: "correctness", title: "Correctness", ask: "Prove both directions.", hints: ["Do you need integral flows here, or are dollar amounts allowed to be fractions?"], checklist: ["(⇒) a funding plan gives a flow of that value.", "(⇐) a full flow gives a funding plan.", "Integrality: needed or not, and why."] },
      { key: "runtime", title: "Time", ask: "Choose a flow algorithm and give the time.", hints: ["Amounts may not be small integers. Which flow algorithm’s bound doesn’t depend on capacities?"], checklist: ["V and E of the network in n, m.", "A polynomial algorithm and its bound."] },
      { key: "example", title: "Illustrate", ask: "Draw the network for the example and give a max flow.", hints: [], checklist: ["Network drawn with capacities.", "Flow value 90K = 30 + 40 + 20."] },
    ],
  },
];
