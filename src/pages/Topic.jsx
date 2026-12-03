import React, { useState } from "react";
import { Link, Rich, Table, Icon, problemStatus } from "../ui";
import { topics, topicById } from "../data/topics";
import { problemById } from "../data/problems";
import { modules } from "../content";
import { LabEmbed, labInfo } from "./LabsPage";

export function Topic({ id, progress }) {
  const t = topicById[id] || topics[0];
  const i = topics.indexOf(t);
  const prev = topics[i - 1], next = topics[i + 1];
  const legacy = t.legacy && modules.find((m) => m.id === t.legacy);
  return (
    <article className="sheet reading">
      <header className="page-opener">
      <p className="crumb"><Link to="">Cover</Link> / Topics / {t.group === "after" ? "after the midterm" : "before the midterm"}</p>
      <h1>{t.title}</h1>
      <p className="byline">
        <span>{t.weeks}</span>
        {t.sources.map((s) => (
          <span key={s.label}>
            {s.pdf ? <a href={`lectures/${s.pdf}#page=${s.page || 1}`} target="_blank" rel="noreferrer">{s.label} <Icon name="external" size={14} /></a> : s.label}, {s.where}
          </span>
        ))}
      </p>
      <p className="lede">{t.summary}</p>
      </header>

      <section>
        <h2>Key ideas</h2>
        <dl className="ideas">
          {t.ideas.map((x) => (
            <div key={x.h}><dt>{x.h}</dt><dd><Rich text={x.p} /></dd></div>
          ))}
        </dl>
      </section>

      <section>
        <h2>How to answer this kind of problem</h2>
        <ol className="answer-steps">{t.howTo.map((s) => <li key={s}><Rich text={s} /></li>)}</ol>
      </section>

      <section className="worked">
        <h2>{t.example.title}</h2>
        <p><Rich text={t.example.body} /></p>
      </section>

      <section>
        <h2>Where points are lost</h2>
        <ul className="trap-list">{t.traps.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>

      {t.runtimes?.length > 0 && (
        <section>
          <h2>Times to cite</h2>
          <Table head={["Algorithm", "Time"]} rows={t.runtimes} caption={`${t.title} runtimes`} />
        </section>
      )}

      {t.lab && (
        <section className="lab-section">
          <h2>Lab: {labInfo[t.lab].title}</h2>
          <p>{labInfo[t.lab].blurb}</p>
          <LabEmbed id={t.lab} />
        </section>
      )}

      {legacy && <ProofOrder module={legacy} />}
      {legacy && <Check module={legacy} />}

      {t.problems.length > 0 && (
        <section>
          <h2>Practise it</h2>
          <ul className="problem-list">
            {t.problems.map((pid) => {
              const p = problemById[pid];
              const s = problemStatus(progress, p);
              return (
                <li key={pid} data-state={s.state}>
                  <Link to={"practice/" + pid}>
                    <span className="problem-src">{p.set === "prep" ? `Prep ${p.number}` : `${p.set.toUpperCase()} ${p.number === "U" ? "ungraded" : "#" + p.number}`}</span>
                    <span className="problem-title">{p.title}</span>
                    <span className="problem-state">{s.state === "done" ? "Worked" : s.state === "started" ? `${s.done}/${s.total} parts` : `${s.total} parts`}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {t.notes && (
        <p className="deep-link">
          Longer notes from the midterm version of this site: <Link to={"archive/notes/" + t.notes} className="text-link">{t.title} in the midterm archive <Icon name="arrow" size={16} /></Link>
        </p>
      )}

      <nav className="pager" aria-label="Topics">
        {prev ? <Link to={"topic/" + prev.id}><Icon name="back" /> {prev.title}</Link> : <span />}
        {next ? <Link to={"topic/" + next.id}>{next.title} <Icon name="arrow" /></Link> : <span />}
      </nav>
    </article>
  );
}

function ProofOrder({ module: m }) {
  const initial = m.proof.map((_, i) => (i + 2) % m.proof.length);
  const [order, setOrder] = useState(initial);
  const [msg, setMsg] = useState("");
  const move = (i, d) => { const a = [...order]; [a[i], a[i + d]] = [a[i + d], a[i]]; setOrder(a); setMsg(""); };
  return (
    <section>
      <h2>Put the proof in order: {m.proofTitle.replace(/\?$/, "")}</h2>
      <p>The steps below are shuffled. Order them by what each one depends on, not by the linking words.</p>
      <ol className="proof-order">
        {order.map((pid, i) => (
          <li key={pid}>
            <p>{m.proof[pid]}</p>
            <span className="proof-moves">
              <button className="button button-quiet" disabled={i === 0} onClick={() => move(i, -1)} aria-label={`Move step ${i + 1} up`}>Up</button>
              <button className="button button-quiet" disabled={i === order.length - 1} onClick={() => move(i, 1)} aria-label={`Move step ${i + 1} down`}>Down</button>
            </span>
          </li>
        ))}
      </ol>
      <div className="button-row">
        <button className="button" onClick={() => setMsg(order.every((v, i) => v === i) ? "Right order. Now write it from memory." : "Not yet. Start with what holds before the first step, then the key implication, then the conclusion.")}>Check the order</button>
        <button className="button button-quiet" onClick={() => { setOrder(initial); setMsg(""); }}>Shuffle again</button>
      </div>
      <p role="status" className="status-line">{msg}</p>
    </section>
  );
}

function Check({ module: m }) {
  const [choice, setChoice] = useState(null);
  const [shown, setShown] = useState(false);
  return (
    <section>
      <h2>Quick check</h2>
      <fieldset className="choice-set">
        <legend>{m.question}</legend>
        {m.choices.map((c, i) => (
          <label key={c} data-correct={shown && i === m.correct ? "yes" : undefined}>
            <input type="radio" name={"q-" + m.id} checked={choice === i} onChange={() => { setChoice(i); setShown(false); }} />
            <span>{c}</span>
          </label>
        ))}
      </fieldset>
      <button className="button" disabled={choice === null} onClick={() => setShown(true)}>Check</button>
      {shown && (
        <div className="feedback" role="status">
          <strong>{choice === m.correct ? "Right." : "Not quite."}</strong> {m.feedback}
        </div>
      )}
    </section>
  );
}
