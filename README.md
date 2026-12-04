# Algorithm Studio · CSE 202 Final

A study site for the CSE 202 final exam (Tuesday, December 8, 2026), designed as an exam blue book. It teaches each technique from the course and, above all, the procedure for writing an answer the way the answer keys grade it: specification, algorithm, correctness, runtime.

Live site: https://aifrion.github.io/algo_study_grad/

## What’s inside

- **Cover:** days to the exam, a score grid for this term’s eight prep problems (exam questions will be examples, parts or variants of them), the four-part answer procedure, and a day-by-day plan.
- **How to answer:** the four parts, the citing rules from the exam cover page, templates for each technique (specification, reduction, greedy proofs, approximation, divide and conquer, the nine-part DP write-up, decision → optimization, flow reductions), a recognition table and a trap list.
- **Topics (13):** divide and conquer, FFT, Select, parallel algorithms and backtracking, dynamic programming, DP for shortest paths and network flow (after the midterm); graph search and reductions, Dijkstra, greedy, MST, amortized analysis and greedy approximation (before). Each has key ideas, how to answer that kind of problem, a worked example, where points are lost, times to cite, a lab where one exists, and links to practice.
- **Guided problems (26):** this term’s eight prep problems (hints that open one at a time and a checklist of what a full answer includes, deliberately no model answers), last Winter’s seven prep problems worked in full (parts follow Final A’s sub-questions), HW5 graded problems 1–5 plus Interleaving, and selected HW3/HW4 problems. Mark a part done when your version would earn the points.
- **Technique drills (14):** read a problem, pick the technique, see the signal.
- **Labs:** Master Theorem, filling the Files DP table, Edmonds–Karp on the Grading network, plus the midterm labs (Dijkstra, bottleneck threshold, interval scheduling, Kruskal, amortized analysis).
- **Cheat sheet:** runtimes, Master Theorem, templates, flow facts, traps and the blue-book checklist. Prints without the navigation.
- **Midterm archive:** the midterm version’s detailed notes, its 20 practice prompts and the lecture PDFs.

Progress (parts done, notes, drill answers) is saved in the browser’s localStorage on one device. There are no accounts, API keys, AI calls or backend.

## Sources

Topic notes cite the lecture decks by slide number (weeks 1, 3–6, 8, 9) or the PDFs in `public/lectures/` by page. Prep-problem model answers follow a study guide whose worked examples were checked by brute force. HW5 graded solutions were written for this site and checked against brute force on random instances (Stablest subsequence, Stablest path, Cafe placement, Knapsack with repetitions, Minimizing trucks). HW3/HW4 model answers paraphrase the answer keys. See [docs/content-guide.md](docs/content-guide.md).

## Run locally

Requires Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

`npm run build` writes static files to `dist/`. Routing uses the URL hash, so any static host works, including a GitHub Pages project subdirectory.

## Tests

```sh
npm test          # algorithm tests, including brute-force checks of the Files DP and the max-flow lab
npm run test:e2e  # browser tests: cover, guided problems, drills, labs, phone layout
```

Browser tests use Chromium at `/usr/bin/chromium` by default; set `CHROMIUM_PATH` to use another executable.

## Code layout

- `src/main.jsx`: the book frame (cover rail, routing)
- `src/pages/`: Cover, Method, Topic, Practice (index and guided problem), Drills, LabsPage, CheatSheet, Archive
- `src/data/`: `topics.js`, `problems.js`, `drills.js`, `method.js` (all study content)
- `src/NewLabs.jsx`, `src/Labs.jsx`: interactive labs; `src/algorithms.js`: their pure logic
- `src/content.js`, `src/examContent.js`, `src/examExercises.js`: midterm-version content used by the archive and the pre-midterm topic pages
- `src/styles.css`: the blue-book design (tokens at the top)
- `PRODUCT.md`, `DESIGN.md`, `.impeccable/`: design context for the Impeccable skill

## Deploy to GitHub Pages

```sh
npm run deploy
```

This builds the site and publishes `dist/` to the `gh-pages` branch. In the repository’s **Settings → Pages**, the source must be **Deploy from a branch → gh-pages → / (root)**.
