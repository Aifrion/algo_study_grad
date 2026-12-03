import React from "react";
import { Link, Icon } from "../ui";
import { chapters } from "../examContent";
import { exercises as baseExercises } from "../content";
import { examExercises } from "../examExercises";
import { answerRequirements } from "../practiceRequirements";
import { ExchangeLab, LoadLab } from "../ExamPrep";

const prompts = [...baseExercises, ...examExercises];
const pdfs = [
  ["week1and2-Dijkstra.pdf", "Weeks 1–2 · Dijkstra"],
  ["week2revised-reductions.pdf", "Week 2 · Reductions"],
  ["Week3-greedyintro.pdf", "Week 3 · Greedy intro"],
  ["Week3-4-MST.pdf", "Weeks 3–4 · MST"],
  ["Week4amortizedtime.pdf", "Week 4 · Amortized time"],
  ["Week4tightamortizedtime.pdf", "Week 4 · Tight amortized analysis"],
  ["Week4approx.pdf", "Week 4 · Approximation"],
];
const laterDecks = [
  "Week 1 · Graph search (50 slides)",
  "Week 5 · Divide and conquer intro (54)",
  "Week 5 · FFT (53)",
  "Week 6 · Select (63)",
  "Week 6 · Parallel, backtracking, intro DP (168)",
  "Week 8 · Dynamic programming (42)",
  "Week 8 · DP for shortest paths (50)",
  "Week 9 · Network flow (77)",
];

export function Archive() {
  return (
    <article className="sheet reading">
      <header className="page-opener">
      <h1>Midterm archive</h1>
      <p className="lede">The notes and practice prompts from the midterm version of this site, kept for the pre-midterm topics, plus the lecture PDFs.</p>
      </header>

      <section>
        <h2>Detailed notes</h2>
        <ul className="lab-list">
          {chapters.map((c) => (
            <li key={c.id}>
              <Link to={"archive/notes/" + c.id}><span className="lab-list-title">{c.title}</span> <Icon name="arrow" size={16} /></Link>
              <p>{c.subtitle}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Lecture PDFs</h2>
        <ul className="pdf-list">
          {pdfs.map(([f, label]) => (
            <li key={f}><a href={"lectures/" + f} target="_blank" rel="noreferrer">{label} <Icon name="external" size={14} /></a></li>
          ))}
        </ul>
        <p>Later decks aren’t in this site; topic pages cite them by slide number:</p>
        <ul className="pdf-list quiet">{laterDecks.map((d) => <li key={d}>{d}</li>)}</ul>
      </section>

      <section>
        <h2>Midterm practice prompts</h2>
        <p>Twenty free-response prompts on the pre-midterm topics. Each has a hint, a self-review list and a reference outline, hidden until you open them.</p>
        {prompts.map((e) => (
          <details key={e.id} className="prompt">
            <summary><span className="problem-src">{e.id.toUpperCase()}</span> {e.title} <span className="prompt-min">{e.minutes} min</span></summary>
            <p>{e.prompt}</p>
            <h4>Include in your answer</h4>
            <ol>{answerRequirements(e).map((r) => <li key={r}>{r}</li>)}</ol>
            <details><summary>Hint</summary><p>{e.hint}</p></details>
            <details><summary>Self-review list</summary><ul>{e.rubric.map((r) => <li key={r}>{r}</li>)}</ul></details>
            <details><summary>Reference outline</summary>{e.outline.map((o) => <p key={o}>{o}</p>)}</details>
          </details>
        ))}
      </section>
    </article>
  );
}

export function ArchiveNotes({ id }) {
  const c = chapters.find((x) => x.id === id) || chapters[0];
  const idx = chapters.indexOf(c);
  return (
    <article className="sheet reading">
      <header className="page-opener">
      <p className="crumb"><Link to="archive">Midterm archive</Link> / Detailed notes</p>
      <h1>{c.title}</h1>
      <p className="lede">{c.subtitle}</p>
      <p className="byline"><span>Sources: {c.source}</span></p>
      </header>
      {c.id === "greedy" && <ExchangeLab />}
      {c.id === "approximation" && <LoadLab />}
      {c.sections.map((s) => (
        <section key={s.title}>
          <h2>{s.title}</h2>
          {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
          {s.steps.length > 0 && <ol>{s.steps.map((p) => <li key={p}>{p}</li>)}</ol>}
          {s.check && (
            <details className="variant">
              <summary>{s.check}</summary>
              <p>{s.answer}</p>
            </details>
          )}
        </section>
      ))}
      <nav className="pager" aria-label="Notes">
        {chapters[idx - 1] ? <Link to={"archive/notes/" + chapters[idx - 1].id}><Icon name="back" /> {chapters[idx - 1].title}</Link> : <span />}
        {chapters[idx + 1] ? <Link to={"archive/notes/" + chapters[idx + 1].id}>{chapters[idx + 1].title} <Icon name="arrow" /></Link> : <span />}
      </nav>
    </article>
  );
}
