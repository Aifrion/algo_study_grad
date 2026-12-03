---
name: Algorithm Studio
description: A CSE 202 final-exam study book dressed as the exam's own blue book; every page is an answer page and every model answer arrives already graded.
colors:
  cover: "#9fc2e7"
  cover-light: "#bdd5ef"
  cover-deep: "#7ea8d6"
  numeral: "#5a85bd"
  navy: "#16326a"
  navy-2: "#2f4c85"
  navy-press: "#0d2552"
  opener-ink: "#23406f"
  paper: "#fbfcfe"
  paper-tint: "#f1f6fc"
  rule: "#d3e2f3"
  rule-strong: "#a8c2e1"
  ink: "#172133"
  ink-2: "#46546f"
  red: "#bf2a20"
  red-margin: "#e49a96"
  red-wash: "#fcefee"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(46px, 8vw, 96px)"
    fontWeight: 850
    lineHeight: 0.9
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 68"
  headline:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(38px, 4.6vw, 56px)"
    fontWeight: 780
    lineHeight: 1
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 78"
  headline-section:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 88"
  title:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 92"
  numeral:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "40px"
    fontWeight: 800
    lineHeight: 1
    fontVariation: "'wdth' 70"
  body:
    fontFamily: "STIX Two Text, STIX Two, Times New Roman, serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "STIX Two Text, STIX Two, Times New Roman, serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.5
  grader-mark:
    fontFamily: "STIX Two Text, STIX Two, Times New Roman, serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.45
  ui:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "15.5px"
    fontWeight: 620
    lineHeight: 1.2
    fontVariation: "'wdth' 92"
  nav:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 520
    lineHeight: 1.3
    fontVariation: "'wdth' 92"
  label:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.1em"
  label-cover:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "10.5px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.16em"
  meta:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.4
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  print: "2px"
  sm: "3px"
  md: "4px"
spacing:
  margin-x: "72px"
  margin-x-mobile: "22px"
  margin-gutter: "44px"
  page-top: "44px"
  page-right: "48px"
  section: "56px"
  rail: "292px"
  measure: "70ch"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: "9px 16px"
  button-primary-hover:
    backgroundColor: "{colors.navy-press}"
    textColor: "{colors.paper}"
  button-primary-large:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.navy}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: "9px 16px"
  button-quiet-hover:
    backgroundColor: "{colors.paper-tint}"
    textColor: "{colors.navy}"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    rounded: "{rounded.print}"
    padding: "5px 11px"
  chip-pressed:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
  cover-rail:
    backgroundColor: "{colors.cover}"
    textColor: "{colors.navy}"
    width: "{spacing.rail}"
    padding: "26px 22px 30px"
  rail-link:
    textColor: "{colors.navy}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: "3px 8px"
  rail-link-hover:
    backgroundColor: "{colors.cover-light}"
  rail-link-current:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
  exam-cover:
    backgroundColor: "{colors.cover}"
    textColor: "{colors.navy}"
    typography: "{typography.display}"
    rounded: "{rounded.sm}"
    padding: "34px 36px 32px"
  page-opener:
    backgroundColor: "{colors.cover}"
    textColor: "{colors.navy}"
    typography: "{typography.headline}"
    rounded: "{rounded.sm}"
    padding: "26px 30px 22px"
  question-number:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    rounded: "{rounded.print}"
    size: "92px"
  statement-box:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.print}"
    padding: "18px 22px 6px"
  hint:
    backgroundColor: "{colors.paper-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
  write-pad:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.print}"
    padding: "0 12px"
  grader-mark:
    textColor: "{colors.red}"
    typography: "{typography.grader-mark}"
  drill-option:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    rounded: "{rounded.sm}"
    padding: "13px 15px"
  drill-option-right:
    backgroundColor: "{colors.cover-light}"
    textColor: "{colors.navy}"
  drill-option-wrong:
    backgroundColor: "{colors.red-wash}"
    textColor: "{colors.red}"
  lab-frame:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.print}"
    padding: "18px 22px"
  worked-example:
    backgroundColor: "{colors.paper-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "4px 26px 12px"
---

# Design System: Algorithm Studio

## Overview

**Creative North Star: "The Graded Blue Book"**

The site is an exam blue book that has already been through the grader's hands. Its outside is cover print: a pale cornflower field printed in deep navy, framed by a thin inset rule, carrying the course, name and exam-date fields like the real booklet. Its inside is answer pages: cool white paper with a single red margin rule down the left, navy apparatus (headings, tables, buttons) and a scholarly serif for everything you read. Red ink belongs to the grader alone, and it arrives only when a model answer is revealed, a trap is named, a choice is wrong, or a part is ticked as earned.

Density is that of a well-set study text, not a dashboard: one reading column held to a 70-character measure, generous section breaks, tables and boxed statements where the exam itself would use them. Progress is shown the way an exam shows it, as a Question | Points score grid, never as rings or bars. There are no cards; containers are either cover printings (blue, framed, lifted slightly off the page) or printed boxes (paper with a 1.5px navy rule).

The world rejects the generic course dashboard: card grids, progress rings, tinted success-green panels and colour-coded difficulty badges. Motion is paper-like and brief, used only where something is revealed.

**Key Characteristics:**
- Two materials only: cover-blue print (rail, home cover, page openers, question numbers) and white answer paper with a red margin rule.
- Navy is the ink of print and apparatus; red is the grader's pen and nothing else.
- Condensed heavy Archivo caps for cover print and numbers, STIX Two Text for reading, JetBrains Mono for parameters and recurrences.
- Square-ish print geometry: 1.5px navy rules, 2–4px corners, no pills, no cards.
- Pale-blue notebook ruling appears only inside the write-here pads.
- Reveal motion (unfold, marks slipping into the margin) is the only ornament motion; reduced motion makes it instant.

## Colors

A two-ink print palette: cornflower cover stock with navy print, cool white paper with blue rules, and one red pen.

### Primary
- **Cover Cornflower** (cover): the blue-book cover stock. Fills the left rail, the home exam cover, every inner-page opener and the question-number box on problem pages. Never a body background, never a button.
- **Cover Navy** (navy): the cover's print and the site's apparatus ink. Headings, links, table heads, primary buttons, the inset frame lines on cover printings, the 1.5px borders of printed boxes, the focus ring. 6.7:1 on cover blue.
- **Pressed Navy** (navy-press): the primary button's hover fill only.

### Secondary
- **Pale Cover** (cover-light): a lighter printing of the cover stock used as a fill state, not a surface: the rail-link hover, a correct drill option, settled graph vertices, accepted MST edges, chosen intervals, the source side of a min cut.
- **Deep Cover** (cover-deep): bar fills in lab level charts, the today-row outline in the study plan, the scrollbar thumb.
- **Faded Numeral** (numeral): the large counter numerals of the four-part procedure strip and the method part list. Large display numerals only (3.7:1 on paper, passes for 40px bold).
- **Second Navy** (navy-2): secondary print: rail group titles, part numbers ("PART 3"), problem-source labels, list markers, graph vertex strokes.
- **Opener Ink** (opener-ink): lede, crumb and byline text when set on a cover opener, where ink-2 would go grey on the blue.

### Tertiary
- **Grader Red** (red): the grader's pen. Model-answer marks in the margin, the tick on a worked prep question in the score grid, "Part N" and the "I'd get these points" toggle once a part is marked done, done states in problem lists, X marks on trap lists, a wrong drill choice, rejected edges in labs, and the one storage-failure alert.
- **Margin Red** (red-margin): the vertical margin rule on every answer page, and the border of rejected edge chips. Decorative only (2.2:1); never text.
- **Red Wash** (red-wash): the ground behind a wrong drill option and the storage alert. Always paired with red text and a red border.

### Neutral
- **Answer Paper** (paper): the page, and the fill of every printed box (statements, labs, score grid, chips, pads).
- **Paper Tint** (paper-tint): hover ground for rows and quiet buttons, hint boxes, worked-example panels, inline code, formula blocks, feedback boxes.
- **Pale Rule** (rule): hairline dividers between list rows and table rows; the ruling lines inside write-here pads.
- **Strong Rule** (rule-strong): borders of unpressed controls (chips, drill options, inputs, pads) and the top rule between answer parts.
- **Ink** (ink): reading text (15.7:1 on paper).
- **Ink Second** (ink-2): ledes, captions, meta lines, self-check questions, footers (7.4:1 on paper).

### Named Rules
**The Grader's Pen Rule.** Red is reserved for what a grader would write: marks, ticks on earned work, traps, wrong answers, rejected items. It never decorates a heading, a button, a link, a chart series or a callout. If removing the red would not remove a judgment, the red is wrong.

**The Cover Stock Rule.** Cover blue is cover material: the rail, the home exam cover, the inner-page opener and the question-number box. Inside the answer page it appears only as Pale Cover fill states, never as a panel colour.

## Typography

**Display Font:** Archivo Variable (with Archivo, Helvetica Neue, Arial)
**Body Font:** STIX Two Text (with STIX Two, Times New Roman)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, SFMono-Regular, Menlo)

**Character:** Archivo, condensed through its width axis (68–92%) and set heavy, is the printer's type on the booklet: cover titles, question numbers, headings, labels, buttons and navigation. STIX Two Text is the student's and the professor's prose: every statement, explanation, model answer and grader mark, with real italics for fields and marks. Mono is for recurrences, parameters and lab numbers only.

### Hierarchy
- **Display** (850, clamp(46px, 8vw, 96px), 0.9, width 68%, uppercase): the "Final examination" title on the home cover only. The days-left stamp beside it is the same face at width 70%, 820, clamp(36px, 4.5vw, 56px), boxed in a 2px navy frame.
- **Headline** (780, clamp(38px, 4.6vw, 56px), 1.0, width 78%, uppercase): page titles inside the cover opener. Problem-page titles step down to clamp(32px, 3.8vw, 46px).
- **Headline Section** (700, 28px, 1.12, width 88%): h2 sections, 56px above (44px and 24px size under 720px). Answer-part titles use 24px.
- **Title** (650, 20px, 1.2, width 92%): h3; topic and lab list titles run 19px at width 90%, weight 680.
- **Numeral** (800, 40px, 1.0, width 70%, Faded Numeral): the counters of the procedure strip and method part list. The question-number box uses 850 at 48px (38px mobile) in navy.
- **Body** (400, 18px, 1.6; 17px under 720px): all reading text, held to the 70ch measure. Problem statements 18px, part prompts 18.5px, drill questions 22px.
- **Lede** (400, 20px, 1.5, max 62ch, Ink Second): one paragraph under a page title.
- **Grader mark** (400 italic, 15.5px, 1.45, Grader Red, rotated -0.6deg): the margin notes beside a revealed model answer.
- **UI** (620, 15.5px, width 92%): buttons; 17px on the primary call to action.
- **Nav** (520, 15px, 1.3, width 92%): rail links; 650 when current.
- **Label** (700, 13px, 0.1em, uppercase): table heads, "Technique", "Hint", "Part N", problem sources (spacing 0.06–0.1em).
- **Label Cover** (650–700, 10.5–12px, 0.16–0.24em, uppercase): cover fields (Name, Course, Exam), rail group titles, the cover imprint line.
- **Meta** (400, 13–14.5px): crumbs, bylines, captions, footers, drill meta.
- **Mono** (400, 15px): formula blocks; inline code at 0.82em on Paper Tint.

### Named Rules
**The Two Voices Rule.** Archivo prints the booklet; STIX writes in it. Anything a student or grader would write (statements, answers, marks, plan items, cover field values) is in the serif; anything the booklet prints (titles, numbers, labels, controls) is in Archivo. Mono only carries math that would break in proportional type.

**The Width Axis Rule.** Hierarchy in Archivo comes from the width axis as much as from size: the bigger and more cover-like the role, the narrower (68% display, 78% page title, 88% section, 92% title and UI). Do not set Archivo display text at normal width.

## Layout

A two-column book. A sticky 292px cover rail on the left (full viewport height, its own scroll) and the answer page on the right. On the page, a red margin rule sits 72px from the page edge; content starts 44px past it (page padding 44px top, 48px right), with the inner column capped at 1180px. Reading blocks are capped at the 70ch measure; boxed statements and pads allow the measure plus 20–48px; lab frames cap at 980px; list tables (problem list, lab list, plan) cap at 820px.

Every page opens with a cover-blue opener spanning the column, 30px above the content. Sections are separated by 56px heading space and by thin navy top rules (1.5px) on contents bars, problem lists, procedure strips and pagers, with pale hairlines between rows. The home page stacks: exam cover with score grid and primary action, the four-part procedure strip (four equal columns divided by hairlines), the dated study plan, then the topic index (auto-fill columns of minimum 300px, 36px apart).

A revealed model answer becomes a two-column spread: the answer at measure + 20px with a 2px navy top rule, and a 180–250px right margin column where the grader marks sit, 30px apart.

**Responsive.** At 960px the rail collapses to a sticky top band (name, kind and a 44px menu toggle); fields and nav open in the band on demand. The margin rule moves to 22px with content 20px past it, and the model-answer spread stacks with marks under the answer. At 720px the base size drops to 17px, the score grid reflows to four cells per row with "Q1"-style labels, the procedure strip goes two-by-two, drill options and cheat-sheet columns go single-column, and the opener bleeds 6px past the column on each side. Print hides the rail, footer, buttons, contents and pager, and removes the margin rule.

## Elevation & Depth

The answer page is flat paper. Depth exists only where cover stock sits on the page: the home exam cover and the inner-page openers lift with a hairline drop plus a long, soft navy-tinted shadow, as a booklet cover would rest on a desk. Everything on the paper (statements, labs, score grid, pads) is a printed box, separated by navy rules, not shadow. The current rail link, a slip of white paper on the blue, carries the one small contact shadow.

### Shadow Vocabulary
- **Cover lift** (`box-shadow: 0 1px 0 rgba(22, 50, 106, 0.25), 0 14px 30px -18px rgba(22, 50, 106, 0.45)`): the home exam cover.
- **Opener lift** (`box-shadow: 0 1px 0 rgba(22, 50, 106, 0.25), 0 12px 26px -20px rgba(22, 50, 106, 0.5)`): inner-page openers.
- **Paper slip** (`box-shadow: 0 1px 2px rgba(22, 50, 106, 0.18)`): the current rail link.
- **Inset outline** (`box-shadow: inset 0 0 0 1.5px var(--cover-deep)`, or 1px navy): today's row in the plan, the correct choice in a proof-order check. A drawn outline, not elevation.

### Named Rules
**The Flat Paper Rule.** Only cover stock casts a shadow. Anything on the answer page is ruled, boxed or tinted, never lifted.

## Shapes

Print geometry. Corners are nearly square: 2px for printed boxes and stamps (statements, labs, chips, question-number box, days-left stamp, pads, empty score cells), 3px for controls and cover printings (buttons, rail links, drill options, hints, exam cover, openers), 4px for soft paper panels (worked examples, formula blocks, feedback, storage alert). Borders are drawn in two weights: 1.5px navy for anything printed or framed, 1px pale rule for row dividers and hairlines. Cover printings carry an inset frame line (1.5px navy at 50–55% opacity, inset 7–10px; 5–6px on small screens), echoing the border printed on a real blue book. Circles appear only as graph vertices and numbered step badges inside labs. The empty score cell is a 22px dashed square, waiting for a tick.

## Components

### Buttons
Printed, compact and decisive.
- **Shape:** gently squared (3px), 1.5px navy border on every variant.
- **Primary:** navy fill, white Archivo UI type, 9px 16px; the cover's "Start / Continue: question N" action is the large size (17px, 12px 20px) with a trailing arrow.
- **Hover / Focus / Active:** fill deepens to Pressed Navy over 0.15s; active nudges down 1px; focus is the global 3px navy outline at 2px offset. Disabled drops to 40% opacity.
- **Quiet:** transparent with navy text and border; hover lays Paper Tint. Used for Hint, Notes and "Decide the technique first".
- **Small:** 4px 10px at 13.5px, for proof-order moves and inline actions.

### Chips
- **Style:** paper fill, navy Archivo 14px, 1.5px Strong Rule border, 2px corners.
- **State:** pressed chips invert to navy fill with white text and navy border; hover lays Paper Tint.

### Cards / Containers
There are no cards. Three container kinds exist:
- **Cover printing** (exam cover, page opener): cover blue, 3px corners, inset navy frame, lift shadow. Padding 34px 36px 32px (cover) and 26px 30px 22px (opener).
- **Printed box** (problem statement, drill question, lab frame, mini-lab, score grid): paper fill, 1.5px navy border, 2px corners, 18px 22px padding.
- **Paper panel** (hint, worked example, feedback, formula, step message, predict prompt): Paper Tint with a 1px rule border, 3–4px corners, 10–16px padding. Worked examples pad 4px 26px 12px.

### Inputs / Fields
- **Write-here pad:** a textarea ruled like an answer page: paper fill, 1px Strong Rule border, 2px corners, 17px serif on a 32px line with a pale rule line every 32px that scrolls with the text. Placeholder is italic.
- **Number fields and selects:** 110px wide, 6px 8px, 1.5px Strong Rule border, 3px corners, mono 16px, with an Archivo 13.5px navy label above.
- **Checkbox toggle:** "I'd get these points", 18px box, Archivo 15px in Ink Second; turns Grader Red once checked.
- **Focus:** the global 3px navy outline; `accent-color` is navy.

### Navigation
- **Cover rail:** cover blue with an inset navy frame; the title "Algorithm Studio" in 800 Archivo caps at width 72% (31px; 24px mobile) over the tracked "Examination book"; then the Name / Course / Exam fields, each a tracked caps label over an italic serif value sitting on a navy underline. Below, the section list in Nav type, grouped under tracked rail-group titles, with the practice sections set off by a navy top rule.
- **States:** hover lays Pale Cover; the current page becomes a white paper slip at weight 650 with the small contact shadow.
- **Mobile:** sticky top band with a 44px square menu toggle bordered in navy; fields and nav expand inside the band.
- **On-page contents:** a horizontal bar of Archivo 15px links between a 1.5px navy top rule and a pale bottom rule.
- **Pager:** previous / next problem links in Archivo 620 under a 1.5px navy rule, with arrow icons.

### Score Grid (signature)
The progress display: a Question | Worked table printed on paper inside the exam cover, 1.5px navy outer border, navy-2 cell rules, a fixed layout of seven cells plus Total. Each cell is a link (minimum 92px tall) showing an empty dashed square, a mono "2/5" fraction, or a red tick once worked, above an Archivo short name. The total is a 34px heavy numeral over "/ 7". Under 720px it reflows to rows of four boxed cells labelled Q1–Q7.

### Answer Part and Grader Marks (signature)
Each part of a guided question is a ruled section: a Strong Rule top line, "PART N" in tracked navy-2 caps beside a 24px title, the serif prompt, then Hint, Show model answer, Notes and the done toggle. The hint slips in as a Paper Tint box with a "HINT" label (0.25s). The model answer unfolds under a 2px navy rule (clip reveal, 0.38s), and the grader's marks slide into the right margin column in red italic serif, rotated -0.6deg (0.45s, 0.12s delay). Marking the part done turns its number and toggle red, the grader's tick.

### Procedure Strip
Four counted columns ("1 Specification … 4 Runtime") under a 1.5px navy rule, each with a 40px Faded Numeral, a title, a short serif line and an italic self-check question.

### Technique Drill
A boxed serif question (22px) over a two-column grid of Archivo option buttons. A correct choice fills Pale Cover with a navy border; a wrong one goes Red Wash with red text, red border and a strike-through. Feedback slips in below with the source cited.

### Labs
Step-through algorithm traces inside a printed box: navy-stroked vertices on paper, settled vertices in Pale Cover, the current vertex solid navy with white label, highlighted edges in 2.8px navy, muted edges dashed at 25% opacity, rejected items struck through in red. Controls sit under a rule with a 4px navy progress bar; step messages and predict prompts use Paper Tint panels; DP tables reveal row by row with the best cell underlined in navy.

## Do's and Don'ts

### Do:
- **Do** open every inner page with a cover-blue opener (title, crumb or byline, lede) so each route reads as a new printing of the cover.
- **Do** keep the red margin rule on every answer page at 72px (22px under 960px) and start content 44px (20px) past it.
- **Do** use red only for grader judgments: marks, earned ticks, traps, wrong choices, rejected items, and the storage-failure alert.
- **Do** show progress as score-grid cells, fractions and ticks, the way an exam's cover shows points.
- **Do** frame anything printed on the page with a 1.5px navy rule and 2–3px corners.
- **Do** set reading text in STIX Two Text at 18px / 1.6 within 70ch, and recurrences and parameters in JetBrains Mono.
- **Do** narrow Archivo through its width axis as roles get larger (68% to 92%).
- **Do** keep motion to short reveals on the ease-out curve (cubic-bezier(0.16, 1, 0.3, 1), 0.15–0.45s) and make every one instant under reduced motion.

### Don't:
- **Don't** use card grids, progress rings, tinted success-green panels or colour-coded badges; this world replaced exactly that dashboard.
- **Don't** use red for headings, links, buttons, emphasis, chart series or decoration.
- **Don't** use cover blue as a panel or section background inside the answer page; inside it, blue appears only as Pale Cover fill states.
- **Don't** put notebook ruling (repeating pale horizontal lines) anywhere but the write-here pads; row dividers and table rules are single hairlines.
- **Don't** lift paper elements with shadows; only cover printings cast one.
- **Don't** set Archivo display text at normal width or in light weights.
- **Don't** use pill shapes or large radii on controls; corners stop at 4px.
