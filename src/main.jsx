import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/archivo/standard.css";
import "@fontsource/stix-two-text/400.css";
import "@fontsource/stix-two-text/400-italic.css";
import "@fontsource/stix-two-text/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "./styles.css";
import { Link, Icon, useStored, daysLeft } from "./ui";
import { topics, groups } from "./data/topics";
import { Cover } from "./pages/Cover";
import { Method } from "./pages/Method";
import { Topic } from "./pages/Topic";
import { PracticeIndex, ProblemPage } from "./pages/Practice";
import { Drills } from "./pages/Drills";
import { LabsPage } from "./pages/LabsPage";
import { CheatSheet } from "./pages/CheatSheet";
import { Archive, ArchiveNotes } from "./pages/Archive";

// Old hash routes from the midterm version of the site.
const legacy = { overview: "", plan: "", proofs: "method", practice: "practice", library: "archive", "exam/start": "method" };
function normalize(raw) {
  let r = raw.replace(/^\/+/, "");
  if (r in legacy) return legacy[r];
  if (r.startsWith("learn/")) return "topic/" + ({ reductions: "graphsearch" }[r.slice(6)] || r.slice(6));
  if (r.startsWith("exam/")) return "archive/notes/" + r.slice(5);
  return r;
}

const sections = [
  { to: "", label: "Cover", match: (r) => r === "" },
  { to: "method", label: "How to answer", match: (r) => r === "method" },
  { to: "practice", label: "Guided problems", match: (r) => r.startsWith("practice") },
  { to: "drills", label: "Technique drills", match: (r) => r === "drills" },
  { to: "labs", label: "Labs", match: (r) => r.startsWith("labs") },
  { to: "cheatsheet", label: "Cheat sheet", match: (r) => r === "cheatsheet" },
  { to: "archive", label: "Midterm archive", match: (r) => r.startsWith("archive") },
];

function App() {
  const [route, setRoute] = useState(() => normalize(location.hash.slice(1)));
  const [menu, setMenu] = useState(false);
  const [progress, setProgress] = useStored("bb-progress-v1", { problems: {}, drills: {} });
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    const f = () => { setRoute(normalize(location.hash.slice(1))); setMenu(false); };
    const s = () => setStorageError(true);
    window.addEventListener("hashchange", f);
    window.addEventListener("storage-unavailable", s);
    return () => { window.removeEventListener("hashchange", f); window.removeEventListener("storage-unavailable", s); };
  }, []);
  useEffect(() => {
    const main = document.getElementById("main");
    if (main) main.focus({ preventScroll: true });
    const cur = document.querySelector('#rail-nav [aria-current="page"]');
    if (cur) cur.scrollIntoView({ block: "nearest" });
  }, [route]);

  const days = daysLeft();
  const [head, ...rest] = route.split("/");
  let page;
  if (head === "") page = <Cover progress={progress} days={days} />;
  else if (head === "method") page = <Method />;
  else if (head === "topic") page = <Topic id={rest[0]} progress={progress} />;
  else if (head === "practice" && rest[0]) page = <ProblemPage id={rest[0]} progress={progress} setProgress={setProgress} />;
  else if (head === "practice") page = <PracticeIndex progress={progress} setProgress={setProgress} />;
  else if (head === "drills") page = <Drills progress={progress} setProgress={setProgress} />;
  else if (head === "labs") page = <LabsPage id={rest[0]} />;
  else if (head === "cheatsheet") page = <CheatSheet />;
  else if (head === "archive" && rest[0] === "notes") page = <ArchiveNotes id={rest[1]} />;
  else if (head === "archive") page = <Archive />;
  else page = <Cover progress={progress} days={days} />;

  return (
    <div className="book">
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main").focus(); }}>Skip to content</a>
      <header className="cover-rail" data-open={menu}>
        <div className="cover-head">
          <Link to="" className="cover-title">
            <span className="cover-name">Algorithm Studio</span>
            <span className="cover-kind">Examination book</span>
          </Link>
          <button className="menu-toggle" aria-expanded={menu} aria-controls="rail-nav" onClick={() => setMenu(!menu)}>
            <Icon name={menu ? "close" : "menu"} />
            <span className="sr-only">{menu ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
        <dl className="cover-fields">
          <div><dt>Name</dt><dd>Brian Yee</dd></div>
          <div><dt>Course</dt><dd>CSE 202</dd></div>
          <div><dt>Exam</dt><dd>Tue, Dec 8{days > 0 ? ` · ${days} ${days === 1 ? "day" : "days"}` : days === 0 ? " · today" : ""}</dd></div>
        </dl>
        <nav id="rail-nav" className="rail-nav" aria-label="Sections">
          <ul>
            {sections.slice(0, 2).map((s) => (
              <li key={s.to}><Link to={s.to} aria-current={s.match(route) ? "page" : undefined}>{s.label}</Link></li>
            ))}
          </ul>
          {groups.map((g) => (
            <div className="rail-group" key={g.id}>
              <p className="rail-group-title">Topics · {g.title.toLowerCase()}</p>
              <ul>
                {topics.filter((t) => t.group === g.id).map((t) => (
                  <li key={t.id}><Link to={"topic/" + t.id} aria-current={route === "topic/" + t.id ? "page" : undefined}>{t.title}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <ul className="rail-tail">
            {sections.slice(2).map((s) => (
              <li key={s.to}><Link to={s.to} aria-current={s.match(route) ? "page" : undefined}>{s.label}</Link></li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="main" tabIndex={-1} className="page">
        {storageError && (
          <p className="storage-warning" role="alert">
            This browser isn’t saving progress, so your marks and notes will be lost when you close the tab.
          </p>
        )}
        <div key={route} className="page-inner">{page}</div>
        <footer className="page-foot">
          <span>Algorithm Studio · CSE 202 · Fall 2026</span>
          <span>Progress is saved in this browser only. <Link to="practice">Export your notes</Link></span>
        </footer>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
