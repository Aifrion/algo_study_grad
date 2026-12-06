import React, { useRef, useState } from "react";
import { problems, problemSets } from "../data/problems";
import { shortSrc, Icon } from "../ui";

function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function today() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" });
}

export function notesMarkdown(progress) {
  const lines = [`# CSE 202 notes (exported ${today()})`, ""];
  let any = false;
  for (const set of problemSets) {
    const list = problems.filter((p) => p.set === set.id);
    const blocks = [];
    for (const p of list) {
      const st = progress.problems?.[p.id];
      if (!st) continue;
      const parts = p.parts.filter((x) => (st.notes?.[x.key] || "").trim() || st.parts?.[x.key]);
      if (!parts.length) continue;
      blocks.push(`### ${shortSrc(p)}: ${p.title}`, "");
      p.parts.forEach((x, i) => {
        const note = (st.notes?.[x.key] || "").trim();
        const done = !!st.parts?.[x.key];
        if (!note && !done) return;
        blocks.push(`**Part ${i + 1}, ${x.title}**${done ? " (marked done)" : ""}`, "");
        if (note) blocks.push(note, "");
      });
    }
    if (blocks.length) { any = true; lines.push(`## ${set.title}`, "", ...blocks); }
  }
  if (!any) lines.push("No notes or marked parts yet.");
  return lines.join("\n");
}

export function NotesBackup({ progress, setProgress }) {
  const file = useRef(null);
  const [msg, setMsg] = useState("");
  const noteCount = Object.values(progress.problems || {}).reduce((n, st) => n + Object.values(st.notes || {}).filter((v) => v.trim()).length, 0);

  const restore = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (!data || data.app !== "algorithm-studio" || typeof data.progress?.problems !== "object") throw new Error("not a backup");
      const inc = data.progress;
      setProgress((cur) => {
        const merged = { ...cur, problems: { ...cur.problems }, drills: { ...cur.drills, ...(inc.drills || {}) } };
        for (const [id, st] of Object.entries(inc.problems)) {
          const c = merged.problems[id] || {};
          merged.problems[id] = { parts: { ...(c.parts || {}), ...(st.parts || {}) }, notes: { ...(c.notes || {}), ...(st.notes || {}) } };
        }
        return merged;
      });
      setMsg(`Restored the backup from ${data.exported || "an earlier date"}. Notes in the backup replaced any notes for the same parts.`);
    } catch {
      setMsg("That file isn’t an Algorithm Studio backup, so nothing was changed.");
    }
  };

  return (
    <section className="backup" aria-labelledby="backup-h">
      <h2 id="backup-h">Your notes</h2>
      <p>
        Notes and marked parts are saved only in this browser, and clearing site data or cookies deletes them. You have {noteCount} {noteCount === 1 ? "note" : "notes"} here. Export a copy to keep somewhere safe, or to move to another device.
      </p>
      <div className="button-row">
        <button className="button" onClick={() => { download(`cse202-notes-${today()}.md`, notesMarkdown(progress), "text/markdown"); setMsg("Downloaded your notes as a text file you can read anywhere."); }}>
          <Icon name="download" size={16} /> Export notes (readable)
        </button>
        <button className="button button-quiet" onClick={() => { download(`algorithm-studio-backup-${today()}.json`, JSON.stringify({ app: "algorithm-studio", version: 1, exported: today(), progress }, null, 2), "application/json"); setMsg("Downloaded a backup file. Use “Restore from backup” on any device to load it."); }}>
          Download backup
        </button>
        <button className="button button-quiet" onClick={() => file.current.click()}>Restore from backup</button>
        <input ref={file} type="file" accept=".json,application/json" hidden onChange={restore} aria-label="Backup file to restore" />
      </div>
      <p role="status" className="status-line">{msg}</p>
    </section>
  );
}
