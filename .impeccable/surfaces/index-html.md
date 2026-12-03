---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["src/main.jsx"]
---

# Surface: Algorithm Studio (whole study site)

Scope: every route of the site (cover/home, method, topic notes, guided practice, technique drills, labs, cheat sheet, sources). Visitor mode: **Read**, with Operate moments (reveal steppers, drills, labs).

Audience and job: Brian, studying for the CSE 202 final on Dec 8, 2026. Job: learn each technique and the procedure for writing an exam answer (spec, algorithm, correctness, runtime) in the professor's format. Action: open a topic or a guided problem, attempt each part on paper, reveal hint, then the model part.

Proof/content: prep problems, Final A, HW1–5 keys, slide decks, Notion study guide. Constraints: static React/Vite on GitHub Pages; localStorage only; no AI calls.

## Direction contract

THESIS: The site is the exam's own blue book: every page is an answer page and every model answer arrives already graded. It refuses the generic course-dashboard (cards, progress rings, tinted green panels) that the old site and every study app ship.

OWN-WORLD: Blue-book cover blue (a pale cornflower field with deep navy print) owns the masthead, rail and section openers; answer pages are cool white with a red margin rule and pale blue ruling only inside write-here pads; grader red is reserved for rubric marks, point deductions and traps. Condensed bold grotesque caps for cover print and question numbers, a scholarly math-capable serif for reading, mono for parameters. Score-box grids (Question | Points) stand in for progress.

STORY: Brian sees how many days remain and which of the seven prep questions he has worked, opens a question, writes each part on paper, reveals hint then model part with grader notes, and leaves knowing exactly what earns points.

FIRST VIEWPORT: Left: navy-on-blue cover rail with the course, name and date fields and the section list. Main: a blue-book cover band with "CSE 202 Final, Tue Dec 8" and days left at display scale, then the score grid of the seven prep questions (click = open), then the four-part answer procedure as a ruled strip. Primary action: "Continue: Question N" in the score grid.

FORM: Exam blue book; my own top grounded candidate (position 1 of 7), chosen by the user over the assigned transit-map direction (candidate 7). seed:96047ca034121473

Signature interaction: the part-by-part reveal on a guided question: each part (Spec, Algorithm, Correctness, Runtime, Example) opens as an answer page whose model text is set in the column while red grader marks slide into the margin. Motion grammar: short paper-like slide/fade on reveal, no other ornament motion; reduced motion = instant.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
