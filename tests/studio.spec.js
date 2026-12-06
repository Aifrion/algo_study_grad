import { test, expect } from "@playwright/test";

function watchErrors(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  return errors;
}

test("cover shows this term's eight prep problems and the four-part procedure", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Final examination" })).toBeVisible();
  await expect(page.locator(".score-grid tbody td a")).toHaveCount(8);
  await expect(page.locator(".procedure-strip li")).toHaveCount(4);
  await expect(page.getByRole("link", { name: /Start: question 1/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test("guided problem: hint, model answer, grader notes and progress", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/#practice/prep1");
  const example = page.locator(".part").nth(4);
  await example.getByRole("button", { name: "Hint" }).click();
  await expect(example.locator(".hint")).toContainText("reverse graph");
  await example.getByRole("button", { name: "Show model answer" }).click();
  await expect(example.locator(".model-text")).toContainText("Answer 5");
  await expect(example.locator(".marks")).toContainText("wrong answer 6");
  for (let i = 0; i < 6; i++) await page.locator(".part").nth(i).getByRole("checkbox").check();
  await page.reload();
  await expect(page.locator(".question-progress")).toContainText("6 of 6 parts marked done");
  await page.goto("/#practice");
  await expect(page.locator('.problem-list li:has(a[href="#practice/prep1"])')).toHaveAttribute("data-state", "done");
  expect(errors).toEqual([]);
});

test("this term's problems: progressive hints, checklist, no model answers", async ({ page }) => {
  await page.goto("/#practice/f1");
  await expect(page.getByRole("button", { name: "Show model answer" })).toHaveCount(0);
  const approach = page.locator(".part").nth(1);
  await approach.getByRole("button", { name: /^Hint/ }).click();
  await expect(approach.locator(".hint")).toHaveCount(1);
  await approach.getByRole("button", { name: /^Next hint/ }).click();
  await expect(approach.locator(".hint")).toHaveCount(2);
  await approach.getByRole("button", { name: "Check my answer" }).click();
  await expect(approach.locator(".checklist-box li")).toHaveCount(4);
  const n = await page.locator(".part").count();
  for (let i = 0; i < n; i++) await page.locator(".part").nth(i).getByRole("checkbox").check();
  await page.goto("/");
  await expect(page.locator(".score-grid td").first()).toHaveAttribute("data-state", "done");
  await expect(page.locator(".score-total strong")).toHaveText("1");
});

test("every guided problem and topic page renders", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/#practice");
  const links = await page.locator(".problem-list a").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  expect(links.length).toBeGreaterThanOrEqual(26);
  for (const href of links) {
    await page.goto("/" + href);
    await expect(page.locator(".question-head h1")).toBeVisible();
    const parts = page.locator(".part");
    const n = await parts.count();
    const fall = href.includes("/f");
    for (let i = 0; i < n; i++) await parts.nth(i).getByRole("button", { name: fall ? "Check my answer" : "Show model answer" }).click();
    await expect(page.locator(fall ? ".checklist-box" : ".model-text")).toHaveCount(n);
  }
  await page.goto("/");
  const topics = await page.locator(".rail-group a").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  expect(topics).toHaveLength(13);
  for (const href of topics) {
    await page.goto("/" + href);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator(".ideas div").first()).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("technique drill records an answer", async ({ page }) => {
  await page.goto("/#drills");
  await page.getByRole("button", { name: "Dynamic programming" }).click();
  await expect(page.locator(".drill-verdict")).toHaveText("Right.");
  await page.reload();
  await expect(page.locator(".drill-meta")).toContainText("1 answered, 1 right");
});

test("new labs reach the course answers", async ({ page }) => {
  await page.goto("/#labs/dp");
  await page.getByRole("button", { name: "Fill all" }).click();
  await expect(page.locator(".lab-verdict")).toContainText("OPT[6] = 3");
  await page.goto("/#labs/flow");
  const aug = page.getByRole("button", { name: "Augment" });
  while (await aug.isEnabled()) await aug.click();
  await expect(page.locator(".lab-verdict")).toContainText("Max flow = 19");
  await page.goto("/#labs/master");
  await page.getByRole("button", { name: "Karatsuba" }).click();
  await expect(page.locator(".lab-verdict")).toContainText("bottom-heavy");
});

test("legacy Dijkstra lab still predicts and steps", async ({ page }) => {
  await page.goto("/#labs/dijkstra");
  await page.getByRole("button", { name: "Predict vertex S", exact: true }).click();
  const next = page.getByRole("button", { name: "Next step", exact: true });
  for (let i = 0; i < 6; i++) await next.click();
  await expect(next).toBeDisabled();
  await expect(page.getByText("All reachable vertices are finalized.")).toBeVisible();
});

test("old midterm links redirect", async ({ page }) => {
  await page.goto("/#learn/reductions");
  await expect(page.locator("h1")).toHaveText("Graph search and reductions");
  await page.goto("/#exam/greedy");
  await expect(page.locator(".crumb")).toContainText("Midterm archive");
});

test("phone layout: menu opens and pages don't scroll sideways", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const r of ["", "practice/prep6", "topic/flow", "labs/dp", "method", "cheatsheet"]) {
    await page.goto("/#" + r);
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, r).toBeLessThanOrEqual(1);
  }
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.locator("#rail-nav").getByRole("link", { name: "Network flow", exact: true }).click();
  await expect(page.locator("h1")).toHaveText("Network flow");
});

test("lecture PDFs are served", async ({ request }) => {
  for (const f of ["week1and2-Dijkstra.pdf", "Week4approx.pdf", "Week3-4-MST.pdf"]) {
    const r = await request.get("/lectures/" + f);
    expect(r.status()).toBe(200);
  }
});

test("notes export and backup restore", async ({ page }) => {
  await page.goto("/#practice/f1");
  const part = page.locator(".part").first();
  await part.getByRole("button", { name: "Notes" }).click();
  await part.locator("textarea").fill("Count every visit to U.");
  await page.goto("/#practice");
  await expect(page.locator(".backup")).toContainText("1 note");
  const [md] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: /Export notes/ }).click()]);
  const text = await (await import("node:fs")).promises.readFile(await md.path(), "utf8");
  expect(text).toContain("Prep 1: Path that visits U at most k times");
  expect(text).toContain("Count every visit to U.");
  const [bk] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Download backup" }).click()]);
  const backupPath = await bk.path();
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.locator(".backup")).toContainText("0 notes");
  await page.locator('input[type="file"]').setInputFiles(backupPath);
  await expect(page.locator(".backup .status-line")).toContainText("Restored the backup");
  await expect(page.locator(".backup")).toContainText("1 note");
});
