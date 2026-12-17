import { after, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

// Load the same TypeScript modules used by the browser without starting a listener.
const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  appType: "custom",
});
after(() => vite.close());
const { answer } = await vite.ssrLoadModule("/src/lib/knowledge.ts");
const { projects } = await vite.ssrLoadModule("/src/data/projects.ts");
const { modules, applications, related, studies } = await vite.ssrLoadModule("/src/data/lab.ts");

test("Offline answers distinguish technologies, contact and unknown personal details", () => {
  for (const [query, phrase] of [
    ["Show projects using React", "Gym Management"],
    ["Tell me about his AI work", "Nemo"],
    ["Email address", "gmail.com"],
    ["How can I reach him?", "gmail.com"],
    ["Where did he intern?", "Infotact"],
    ["What is his degree?", "Anna University"],
    ["Skills in database development", "PostgreSQL"],
    ["What are his certifications?", "Cloud Computing"],
    ["What about his salary?", "isn’t listed"],
    ["Tell me about quantum optics", "couldn’t find"],
    ["Which projects use Docker?", "isn’t explicitly listed"],
  ])
    assert.ok(answer(query).text.includes(phrase), query);
});

test("Misspellings, project follow-ups and navigation", () => {
  assert.match(answer("IPL project GitHub").text, /No public repository/);
  assert.match(answer("AssetFlow demo").text, /No verified live demo/);
  assert.equal(answer("AssetFlow GitHub").actions.at(-1).label, "GitHub · Express build");
  const first = answer("Explain Assetflwo architecture");
  assert.match(first.text, /SQLAlchemy/);
  assert.match(answer("What are its features?", first.subject).text, /Role-Based/);
  assert.match(answer("Show AI projects", first.subject).text, /Nemo/);
  assert.equal(answer("Open my résumé").actions[0].url.endsWith(".pdf"), true);
  assert.equal(answer("Go to the simulation arena").actions[0].section, "client-challenge");
  assert.equal(answer("Open projects").actions[0].section, "projects");
});

test("Every featured project has a case study and a complete, distinct client brief", () => {
  for (const project of projects) {
    const study = studies[project.slug];
    assert.ok(study.problem && study.brief && study.steps.length >= 3);
    assert.equal(new Set(study.options.map(([text]) => text)).size, 3);
    for (const [choice, explanation] of study.options) assert.ok(choice && explanation);
    const response = answer("Explain the architecture of " + project.title);
    assert.equal(response.subject, project.slug);
    assert.ok(response.text.includes(study.steps[0][1]));
  }
});

test("Every technology has an application and links only to known projects", () => {
  assert.equal(modules.length, 6);
  for (const group of modules) {
    assert.ok(group.skills.length > 0);
    for (const { name } of group.skills) {
      assert.ok(applications[name], name);
      for (const match of related(name)) assert.ok(projects.some((p) => p.slug === match.slug));
    }
  }
});
