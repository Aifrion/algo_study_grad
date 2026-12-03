# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

One user: Brian Yee, a CS M.S. student at UC San Diego taking CSE 202 (Algorithm Design and Analysis, Fall 2026, Prof. Russell Impagliazzo). He uses the site to study for the **final exam on Tuesday, December 8, 2026**. He studies on a laptop and also opens the site on other devices, so it must work on a phone.

His situation: the final is about a week away, the exam is open-notes (a handwritten blue book), and every question on last Winter's final was a part or a variant of one of seven published prep problems. He has lecture slides, homework answer keys, the prep sheet, a practice final, and Notion notes. What he lacks is fluency with the *procedure* of answering: turning an unfamiliar problem into a specification, a technique, a correctness argument and a runtime, in the professor's format.

## Product Purpose

A study site that teaches the course's algorithm techniques and, above all, **how to answer an exam problem the way the professor grades it**. Success means Brian can face a new prep-problem variant and produce, on paper, a spec, an algorithm, a correctness argument and a full runtime without looking at a solution first.

## Positioning

Built from this course's own materials (slides, answer keys, prep sheet, Final A) and graded against the professor's own rubric shapes, not a generic algorithms tutorial. Practice teaches the procedure step by step: attempt one part on paper, then reveal hints and the model part, then move on.

## Operating Context

- Exam format to prepare for: 3 hours (last Winter), open blue-book notes, problems are parts or variants of the seven prep problems. This term's format is not confirmed.
- The professor's answer formats (from the answer keys and HW instructions): problem specification (instance, solution format, constraints, objective); reductions (algorithm, correctness in both directions, time with every size parameter); DP in nine parts (spec, sub-problems, base cases, recursion with justification, order, output, pseudocode, runtime, small example); greedy proofs (stays ahead, exchange, achieves the bound); D&C with explicit Master Theorem parameters.
- Brian writes solutions in prose, as the professor's ungraded keys do, rather than pseudocode-first.
- He lost points on problem specification on the midterm (6/10) and wants practice writing specs.
- He learns best by working a problem himself with hints, and by stepping through traces of an algorithm on a small example.

## Capabilities and Constraints

- Static site: React 19 + Vite 7, hash routing, deployed to GitHub Pages at aifrion.github.io/algo_study_grad via `npm run deploy` (gh-pages branch). No backend, accounts, API keys or AI calls.
- Progress and notes persist only in browser localStorage on one device.
- Coverage is cumulative: the pre-midterm topics (graph search, Dijkstra, reductions, greedy, MST, amortized analysis, approximation) stay, and the post-midterm topics (divide and conquer, FFT, Select, parallel algorithms and backtracking, dynamic programming, DP for shortest paths, network flow) get the most depth.
- Practice modes: guided step-by-step problems (write a part on paper, reveal the hint and model part one at a time) and technique-picker drills. No timed exam mode for now.
- Full worked solutions may include HW1–HW5 graded problems (HW5 was submitted Dec 1) and the seven prep problems.
- Lecture PDFs for weeks 1–4 ship in `public/lectures/`. Later decks exist only as text in the CSE Claude project; cite them by deck and slide number.

## Brand Commitments

None binding beyond the course name (CSE 202) and the existing site name, Algorithm Studio, which may be kept or replaced.

## Evidence on Hand

- Winter 2026 final prep problems (7) and Final A (practice final) with its sub-questions.
- HW1–HW4 graded answer keys, HW5 problems and ungraded key (Fall 2026).
- Slide decks: weeks 1, 3, 4, 5 (D&C intro, FFT), 6 (Select, parallel), 8 (DP, DP for shortest paths), 9 (network flow); weeks 1–2 Dijkstra, reductions, MST and amortized PDFs in the repo.
- Notion: Final Exam Study Guide (worked solutions to all seven prep problems verified by brute force, runtime cheat sheet, recognition table, eight variants) and lecture pages for each week.
- Not on hand: weeks 7 and 10 decks, this term's exam format, official point allocations for the final. Do not invent them.

## Product Principles

1. Procedure over recall: every topic ends in how to write the answer, not just what the algorithm is.
2. Attempt before reveal: hints and model answers stay hidden until asked for, one part at a time.
3. The professor's format is the format: headings, order and parameters match the answer keys.
4. Show the mechanism on a small example; traces beat prose for how an algorithm moves.
5. Every claim is sourced to a slide, key or prep problem, and every worked example is checked.

## Accessibility & Inclusion

No stated requirements beyond sound defaults: readable math, keyboard-operable reveals and steppers, sufficient contrast, reduced-motion support.
