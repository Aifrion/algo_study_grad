import React from "react";
import { Link, Icon, problemStatus } from "../ui";
import { problems } from "../data/problems";
import { procedure, plan, examFacts } from "../data/method";
import { topics, groups } from "../data/topics";

const shortNames = {
  f1: "Path, ≤ k in U",
  f2: "Successor in window",
  f3: "Bookmarks",
  f4: "Bookmarks 2",
  f5: "Bookmarks 3",
  f6: "List coloring",
  f7: "Lunchbox",
  f8: "Funding",
};

function todayLabel() {
  const d = new Date().toLocaleDateString("en-US", { timeZone: "America/Los_Angeles", weekday: "short", month: "numeric", day: "numeric" });
  return d.replace(",", "");
}

export function Cover({ progress, days }) {
  const prep = problems.filter((p) => p.set === "fall26");
  const statuses = prep.map((p) => ({ p, s: problemStatus(progress, p) }));
  const worked = statuses.filter((x) => x.s.state === "done").length;
  const last = progress.lastProblem && problems.find((p) => p.id === progress.lastProblem);
  const next = (last && last.set === "fall26" && problemStatus(progress, last).state !== "done" && last) || statuses.find((x) => x.s.state !== "done")?.p || prep[0];
  const today = todayLabel();

  return (
    <>
      <section className="exam-cover" aria-labelledby="cover-h">
        <div className="exam-cover-print">
          <h1 id="cover-h" className="exam-cover-title">Final examination</h1>
          <p className="exam-cover-date">
            {examFacts.label}
            <span className="exam-cover-days">
              {days > 1 ? `${days} days to go` : days === 1 ? "Tomorrow" : days === 0 ? "Today" : "Exam finished"}
            </span>
          </p>
        </div>
        <div className="score-box">
          <table className="score-grid">
            <caption>This term’s prep problems worked. The exam’s questions will be examples, parts or variants of these eight.</caption>
            <thead>
              <tr>
                <th scope="row">Question</th>
                {statuses.map(({ p }) => <th scope="col" key={p.id}>{p.number}</th>)}
                <th scope="col">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Worked</th>
                {statuses.map(({ p, s }) => (
                  <td key={p.id} data-state={s.state}>
                    <Link to={"practice/" + p.id} data-n={"Q" + p.number} aria-label={`Question ${p.number}, ${p.title}: ${s.state === "done" ? "worked" : s.state === "started" ? `${s.done} of ${s.total} parts` : "not started"}`}>
                      {s.state === "done" ? <Icon name="check" size={22} /> : s.state === "started" ? <span className="score-frac">{s.done}/{s.total}</span> : <span className="score-empty" />}
                      <span className="score-name">{shortNames[p.id]}</span>
                    </Link>
                  </td>
                ))}
                <td className="score-total"><strong>{worked}</strong><span>/ {prep.length}</span></td>
              </tr>
            </tbody>
          </table>
          <Link to={"practice/" + next.id} className="button button-primary">
            {problemStatus(progress, next).state === "new" ? "Start" : "Continue"}: question {next.number}, {next.title}
            <Icon name="arrow" />
          </Link>
        </div>
        <p className="exam-cover-imprint">University of California San Diego · CSE 202 · Fall 2026</p>
      </section>

      <section className="sheet" aria-labelledby="proc-h">
        <h2 id="proc-h">Every answer has four parts</h2>
        <p className="lede">The answer keys grade each part separately. Write them in this order, as headings, in your blue book.</p>
        <ol className="procedure-strip">
          {procedure.map((s) => (
            <li key={s.id}>
              <h3>{s.name}</h3>
              <p className="procedure-short">{s.short}</p>
              <p className="procedure-check">{s.check}</p>
            </li>
          ))}
        </ol>
        <p><Link to="method" className="text-link">Templates for each technique <Icon name="arrow" size={16} /></Link></p>
      </section>

      <section className="sheet" aria-labelledby="plan-h">
        <h2 id="plan-h">Between now and the exam</h2>
        <ul className="plan-list">
          {plan.map((d) => (
            <li key={d.day} aria-current={d.day.startsWith(today) ? "date" : undefined}>
              <span className="plan-day">{d.day}</span>
              <span className="plan-focus">{d.focus}{d.done && <span className="plan-done">Done when: {d.done}</span>}</span>
            </li>
          ))}
        </ul>
        <ul className="fact-list">
          {examFacts.lines.map((l) => <li key={l}>{l}</li>)}
        </ul>
      </section>

      <section className="sheet" aria-labelledby="topics-h">
        <h2 id="topics-h">Topics</h2>
        {groups.map((g) => (
          <div key={g.id} className="topic-index">
            <h3>{g.title}</h3>
            <p className="topic-index-note">{g.note}</p>
            <ul>
              {topics.filter((t) => t.group === g.id).map((t) => (
                <li key={t.id}>
                  <Link to={"topic/" + t.id}>
                    <span className="topic-index-title">{t.title}</span>
                    <span className="topic-index-weeks">{t.weeks}</span>
                  </Link>
                  <p>{t.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
