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
const { certificates, certificateFolder, searchCertificates } =
  await vite.ssrLoadModule("/src/data/certificates.ts");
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
    ["What are his certifications?", "AWS Shared Responsibility Model"],
    ["What about his salary?", "isn’t listed"],
    ["Tell me about quantum optics", "couldn’t find"],
    ["Which projects use Docker?", "isn’t explicitly listed"],
  ])
    assert.ok(answer(query).text.includes(phrase), query);
});

test("Drive documents have distinct working link formats and a searchable catalog", () => {
  assert.equal(new Set(certificates.map((item) => item.driveId)).size, certificates.length);
  for (const item of certificates) {
    assert.ok(item.title && item.category && (item.organization || item.date));
    assert.match(item.driveId, /^[a-zA-Z0-9_-]+$/);
    const url = "https://drive.google.com/file/d/" + item.driveId;
    assert.equal(item.credential, url + "/view");
    assert.equal(item.preview, url + "/preview");
    assert.ok(searchCertificates(item.title, item.category).includes(item));
  }
  assert.equal(searchCertificates("Round", "Hackathons").length, 3);
  assert.equal(searchCertificates("Infotact", "Internships").length, 1);
  assert.equal(searchCertificates("MongoDB", "Hackathons").length, 0);
});

test("The offline assistant uses the Drive catalog for counts, originals and missing documents", () => {
  const overview = answer("How many certificates does he have?");
  assert.ok(overview.text.startsWith(certificates.length + " certificates"));
  assert.ok(overview.actions.some((action) => action.url === certificateFolder));
  assert.ok(answer("Open certificates").actions[0].section === "certificates");
  const aws = answer("Open the AWS certificate");
  assert.match(aws.text, /Shared Responsibility Model/);
  assert.ok(aws.actions.some((action) => action.url === searchCertificates("AWS")[0].credential));
  assert.match(answer("What are his hackathons?").text, /Prasunethon/);
  assert.match(answer("Kaggle certificate").text, /without a Drive file/);
  assert.match(answer("Is there a Kubernetes certificate?").text, /couldn’t find/);
});

test("Internship queries return the matching employer, period and work", () => {
  const history = answer("Where did he intern?").text;
  assert.match(history, /Prompt Engineering Intern/);
  assert.match(history, /Machine Learning Intern/);
  assert.doesNotMatch(history, /undefined|null/);
  assert.match(answer("ML internship").text, /InternPe.*Jun 2026.*Aug 2026/);
  assert.match(answer("InternPe").text, /car price predictor/);
  assert.match(answer("InAmigos").text, /InAmigos Foundation.*Oct 2026.*2 weeks/);
  assert.match(answer("Prompt engineering internship").text, /output formats/);
});

test("Internship answers link to the matching certificates", () => {
  for (const name of ["Infotact", "Tech Vedhu"]) {
    const result = answer("Where did he intern at " + name + "?");
    assert.ok(result.text.includes(name));
    assert.ok(result.actions.some((a) => a.url === searchCertificates(name, "Internships")[0].credential));
  }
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
