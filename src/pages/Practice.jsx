import React, { useEffect, useState } from "react";
import { Link, Rich, Blocks, Icon, problemStatus } from "../ui";
import { problems, problemSets, problemById } from "../data/problems";
import { topicById } from "../data/topics";

const srcLabel = (p) => (p.set === "prep" ? `Prep problem ${p.number}` : p.number === "U" ? `${p.set.toUpperCase()} ungraded` : `${p.set.toUpperCase()} graded #${p.number}`);

export function PracticeIndex({ progress }) {
  return (
    <article className="sheet reading">
      <header className="page-opener">
      <h1>Guided problems</h1>
      <p className="lede">Each problem is broken into the parts the exam asks for. Write a part on paper, then open the hint if you’re stuck, then the model answer and the grader’s notes. Mark the part done when your version would have earned the points.</p>
      </header>
      {problemSets.map((set) => {
        const list = problems.filter((p) => p.set === set.id);
        return (
          <section key={set.id}>
            <h2>{set.title}</h2>
            <p>{set.note}</p>
            <ul className="problem-list">
              {list.map((p) => {
                const s = problemStatus(progress, p);
                return (
                  <li key={p.id} data-state={s.state}>
                    <Link to={"practice/" + p.id}>
                      <span className="problem-src">{p.set === "prep" ? `Prep ${p.number}` : p.number === "U" ? "Ungraded" : "#" + p.number}</span>
                      <span className="problem-title">{p.title}</span>
                      <span className="problem-state">{s.state === "done" ? "Worked" : s.state === "started" ? `${s.done}/${s.total} parts` : `${s.total} parts`}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </article>
  );
}

export function ProblemPage({ id, progress, setProgress }) {
  const p = problemById[id];
  useEffect(() => {
    if (p) setProgress((x) => ({ ...x, lastProblem: p.id }));
  }, [id]);
  if (!p) return <article className="sheet reading"><h1>Problem not found</h1><p><Link to="practice" className="text-link">Back to the guided problems</Link></p></article>;
  const st = progress.problems?.[p.id] || {};
  const update = (fn) =>
    setProgress((x) => {
      const cur = x.problems?.[p.id] || {};
      return { ...x, problems: { ...x.problems, [p.id]: fn({ parts: {}, notes: {}, ...cur }) } };
    });
  const s = problemStatus(progress, p);
  const list = problems.filter((q) => q.set === p.set);
  const i = list.indexOf(p);

  return (
    <article className="sheet reading problem">
      <header className="page-opener">
      <p className="crumb"><Link to="practice">Guided problems</Link> / {problemSets.find((x) => x.id === p.set).title}</p>
      <header className="question-head">
        <div className="question-num" aria-hidden="true">
          <span>Question</span>
          <strong>{p.number === "U" ? "U" : p.number}</strong>
        </div>
        <div>
          <h1>{p.title}</h1>
          <p className="question-progress">{srcLabel(p)} · {s.done} of {s.total} parts marked done</p>
        </div>
      </header>
      </header>

      <section className="statement" aria-label="Problem statement">
        {p.statement.map((x) => <p key={x}><Rich text={x} /></p>)}
      </section>

      <TechniqueReveal p={p} />

      <ol className="parts">
        {p.parts.map((part, n) => (
          <Part
            key={part.key}
            part={part}
            n={n + 1}
            done={!!st.parts?.[part.key]}
            note={st.notes?.[part.key] || ""}
            onDone={(v) => update((c) => ({ ...c, parts: { ...c.parts, [part.key]: v } }))}
            onNote={(v) => update((c) => ({ ...c, notes: { ...c.notes, [part.key]: v } }))}
          />
        ))}
      </ol>

      {p.variants?.length > 0 && (
        <section className="variants">
          <h2>Variants to try next</h2>
          <p>Last Winter’s final asked variants like these. Give each one ten minutes: spec, algorithm, one correctness sentence, runtime.</p>
          {p.variants.map((v) => (
            <details key={v.q} className="variant">
              <summary>{v.q}</summary>
              <p><Rich text={v.a} /></p>
            </details>
          ))}
        </section>
      )}

      <p className="deep-link">
        Topics: {p.topics.map((tid, k) => <React.Fragment key={tid}>{k > 0 && ", "}<Link to={"topic/" + tid} className="text-link">{topicById[tid].title}</Link></React.Fragment>)}
      </p>

      <nav className="pager" aria-label="Problems in this set">
        {list[i - 1] ? <Link to={"practice/" + list[i - 1].id}><Icon name="back" /> {list[i - 1].title}</Link> : <span />}
        {list[i + 1] ? <Link to={"practice/" + list[i + 1].id}>{list[i + 1].title} <Icon name="arrow" /></Link> : <span />}
      </nav>
    </article>
  );
}

function TechniqueReveal({ p }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="technique">
      {open ? (
        <p><span className="technique-label">Technique</span> {p.technique}</p>
      ) : (
        <button className="button button-quiet" onClick={() => setOpen(true)}>Decide the technique first, then check it</button>
      )}
    </div>
  );
}

function Part({ part, n, done, note, onDone, onNote }) {
  const [hint, setHint] = useState(false);
  const [model, setModel] = useState(false);
  const [pad, setPad] = useState(!!note);
  const hid = `h-${part.key}`;
  return (
    <li className="part" data-done={done || undefined}>
      <h2 className="part-title" id={hid}><span className="part-n">Part {n}</span> {part.title}</h2>
      <p className="part-ask"><Rich text={part.ask} /></p>

      {pad ? (
        <label className="pad">
          <span className="sr-only">Your notes for part {n}</span>
          <textarea value={note} onChange={(e) => onNote(e.target.value)} rows={4} placeholder="Notes for this part (saved in this browser). Your real answer goes on paper." />
        </label>
      ) : null}

      <div className="part-actions">
        {part.hint && (
          <button className="button button-quiet" aria-expanded={hint} onClick={() => setHint(!hint)}>{hint ? "Hide hint" : "Hint"}</button>
        )}
        <button className="button" aria-expanded={model} onClick={() => setModel(!model)}>{model ? "Hide model answer" : "Show model answer"}</button>
        {!pad && <button className="button button-quiet" onClick={() => setPad(true)}><Icon name="pen" size={16} /> Notes</button>}
        <label className="done-toggle">
          <input type="checkbox" checked={done} onChange={(e) => onDone(e.target.checked)} />
          <span>I’d get these points</span>
        </label>
      </div>

      {hint && <p className="hint" role="status"><span>Hint</span> <Rich text={part.hint} /></p>}
      {model && (
        <div className="model">
          <div className="model-text">
            <Blocks blocks={part.model} />
          </div>
          {part.marks?.length > 0 && (
            <aside className="marks" aria-label="Grader’s notes">
              {part.marks.map((m) => <p key={m}>{m}</p>)}
            </aside>
          )}
        </div>
      )}
    </li>
  );
}
