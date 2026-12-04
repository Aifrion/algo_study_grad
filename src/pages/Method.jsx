import React from "react";
import { Link, Rich, Table, Icon } from "../ui";
import { procedure, templates, recognition, traps, examFacts } from "../data/method";

export function Method() {
  return (
    <article className="sheet reading">
      <header className="page-opener">
      <h1>How to answer a question</h1>
      <p className="lede">The procedure the answer keys follow, a template for each technique, and how to tell which technique a problem wants.</p>
      </header>
      <nav className="contents" aria-label="On this page">
        <a href="#m-parts" onClick={jump}>The four parts</a>
        <a href="#m-cite" onClick={jump}>Citing what you know</a>
        <a href="#m-templates" onClick={jump}>Templates</a>
        <a href="#m-recognize" onClick={jump}>Which technique?</a>
        <a href="#m-traps" onClick={jump}>Traps</a>
      </nav>

      <section id="m-parts">
        <h2>The four parts</h2>
        <ol className="part-list">
          {procedure.map((p) => (
            <li key={p.id}>
              <h3>{p.name}</h3>
              <p><Rich text={p.body} /></p>
              <p className="self-check"><span>Check:</span> {p.check}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="m-cite">
        <h2>Citing what you know</h2>
        <p>From the cover page of the prep sheet and Final A:</p>
        <ul>{examFacts.citing.map((c) => <li key={c}>{c}</li>)}</ul>
      </section>

      <section id="m-templates">
        <h2>Templates</h2>
        <p>Pick the one your technique needs and use its steps as headings.</p>
        <nav className="contents contents-small" aria-label="Templates">
          {templates.map((t) => <a key={t.id} href={"#t-" + t.id} onClick={jump}>{t.title}</a>)}
        </nav>
        {templates.map((t) => (
          <section key={t.id} id={"t-" + t.id} className="template">
            <h3>{t.title}</h3>
            <p className="template-when"><span>Use it when</span> {t.when}</p>
            <ol>{t.steps.map((s) => <li key={s}><Rich text={s} /></li>)}</ol>
            <p className="margin-note"><Rich text={t.model} /></p>
          </section>
        ))}
      </section>

      <section id="m-recognize">
        <h2>Which technique?</h2>
        <p>Read the problem for these signals. The last column is the problem from last Winter’s prep sheet (W1–W7) that uses it.</p>
        <Table
          head={["If the problem says…", "Try", "Course example", "Winter prep"]}
          rows={recognition.map((r) => [r.says, r.tryThis, r.example, r.prep || "—"])}
          caption="Recognition table"
        />
        <p><Link to="drills" className="text-link">Practise this with the technique drills <Icon name="arrow" size={16} /></Link></p>
      </section>

      <section id="m-traps">
        <h2>Traps</h2>
        <ul className="trap-list">{traps.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
    </article>
  );
}

export function jump(e) {
  const id = e.currentTarget.getAttribute("href").slice(1);
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}
