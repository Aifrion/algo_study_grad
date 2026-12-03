import React, { useState } from "react";
import { Link, Icon } from "../ui";
import { drills, techniques } from "../data/drills";

export function Drills({ progress, setProgress }) {
  const answered = progress.drills || {};
  const firstOpen = Math.max(0, drills.findIndex((d) => !(d.id in answered)));
  const [i, setI] = useState(firstOpen);
  const d = drills[i];
  const picked = answered[d.id];
  const right = drills.filter((x) => answered[x.id] === x.answer).length;
  const pick = (t) => setProgress((x) => ({ ...x, drills: { ...x.drills, [d.id]: t } }));
  const reset = () => { setProgress((x) => ({ ...x, drills: {} })); setI(0); };

  return (
    <article className="sheet reading">
      <header className="page-opener">
      <h1>Technique drills</h1>
      <p className="lede">Read the problem and pick the technique before thinking about details. On the exam this choice decides the next three hours, and the signals repeat.</p>
      </header>
      <p className="drill-meta">
        Drill {i + 1} of {drills.length} · {Object.keys(answered).length} answered, {right} right
        {Object.keys(answered).length > 0 && <button className="button button-quiet button-small" onClick={reset}>Start over</button>}
      </p>

      <section className="drill" aria-labelledby="drill-q">
        <p id="drill-q" className="drill-q">{d.statement}</p>
        <fieldset className="drill-options">
          <legend className="sr-only">Which technique?</legend>
          {d.options.map((t) => {
            const state = picked ? (t === d.answer ? "right" : t === picked ? "wrong" : "idle") : "idle";
            return (
              <button key={t} type="button" data-state={state} aria-pressed={picked === t} disabled={!!picked && picked !== t && t !== d.answer} onClick={() => !picked && pick(t)}>
                {techniques[t]}
                {state === "right" && <Icon name="check" size={18} />}
              </button>
            );
          })}
        </fieldset>
        {picked && (
          <div className="drill-feedback" role="status">
            <p className="drill-verdict" data-wrong={picked !== d.answer || undefined}>{picked === d.answer ? <strong>Right.</strong> : <><strong>Not this one.</strong> {d.whyNot[picked]}</>}</p>
            <p><strong>The signal.</strong> {d.signal}</p>
            <p className="drill-source">From: {d.source}</p>
          </div>
        )}
      </section>

      <nav className="pager" aria-label="Drills">
        {i > 0 ? <button className="button button-quiet" onClick={() => setI(i - 1)}><Icon name="back" /> Previous</button> : <span />}
        {i < drills.length - 1 ? (
          <button className="button" onClick={() => setI(i + 1)}>Next drill <Icon name="arrow" /></button>
        ) : (
          <Link to="method" className="button">Review the recognition table <Icon name="arrow" /></Link>
        )}
      </nav>
    </article>
  );
}
