import React from "react";
import { Link, Icon } from "../ui";
import { Lab } from "../Labs";
import { MasterLab, DPLab, FlowLab } from "../NewLabs";

export const labInfo = {
  master: { title: "Master Theorem", blurb: "Set a, b and d, or pick a course example, and watch which level of the recursion tree dominates.", topic: "dc" },
  dp: { title: "Fill the Files table", blurb: "Fill prep problem 4’s DP row by row on the Final A instance, then change k and ℓ.", topic: "dp" },
  flow: { title: "Augmenting paths on Grading", blurb: "Step Edmonds–Karp through prep problem 7’s network until no augmenting path remains.", topic: "flow" },
  dijkstra: { title: "Dijkstra step by step", blurb: "Predict the next vertex to finalize, then step and check the distance table.", topic: "dijkstra" },
  reductions: { title: "Bottleneck threshold", blurb: "Move a threshold and test reachability on the edges that survive.", topic: "graphsearch" },
  greedy: { title: "Interval scheduling rules", blurb: "Compare earliest finish with the rules that fail.", topic: "greedy" },
  mst: { title: "Kruskal", blurb: "Predict accept or reject for each edge in weight order.", topic: "mst" },
  amortized: { title: "Potential and union–find", blurb: "The cash-register potential, then path compression on a union-by-rank tree.", topic: "amortized" },
};
const order = ["master", "dp", "flow", "dijkstra", "reductions", "greedy", "mst", "amortized"];

export function LabEmbed({ id }) {
  if (id === "master") return <MasterLab />;
  if (id === "dp") return <DPLab />;
  if (id === "flow") return <FlowLab />;
  return <div className="lab legacy-lab"><Lab id={id} onComplete={() => {}} /></div>;
}

export function LabsPage({ id }) {
  if (id && labInfo[id]) {
    const l = labInfo[id];
    return (
      <article className="sheet reading">
        <header className="page-opener">
        <p className="crumb"><Link to="labs">Labs</Link></p>
        <h1>{l.title}</h1>
        <p className="lede">{l.blurb}</p>
        </header>
        <LabEmbed id={id} />
        <p className="deep-link"><Link to={"topic/" + l.topic} className="text-link">Read the topic notes <Icon name="arrow" size={16} /></Link></p>
      </article>
    );
  }
  return (
    <article className="sheet reading">
      <header className="page-opener">
      <h1>Labs</h1>
      <p className="lede">Small interactive traces. Predict the next step before you press the button.</p>
      </header>
      <ul className="lab-list">
        {order.map((k) => (
          <li key={k}>
            <Link to={"labs/" + k}><span className="lab-list-title">{labInfo[k].title}</span> <Icon name="arrow" size={16} /></Link>
            <p>{labInfo[k].blurb}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
