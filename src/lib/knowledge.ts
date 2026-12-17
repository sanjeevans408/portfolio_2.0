import { profile } from "../data/profile";
import { projects, futureProjects, type Project } from "../data/projects";
import { experiences, education } from "../data/experience";
import { additionalTraining, certificateFolder, certificateInfo, certificates } from "../data/certificates";
import { services } from "../data/services";
import { socials } from "../data/socials";
import { applications, modules, related, studies } from "../data/lab";

export type Action = { label: string; section?: string; project?: string; url?: string; skill?: string };
export type Answer = { text: string; actions?: Action[]; subject?: string };
const section = (label: string, id: string): Action => ({ label, section: id });
const projectLink = (p: Project): Action => ({ label: p.title, section: "projects", project: p.slug });
const resume = { label: "Open résumé", url: profile.resume };
const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\.js\b/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

// A small bounded edit-distance check also supports transposed letters.
function similar(a: string, b: string) {
  if (a === b) return true;
  if (a.length < 4 || b.length < 4 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (a[i] === b[i]) i++;
  if (a.length === b.length)
    return (
      a.slice(i + 1) === b.slice(i + 1) ||
      (a[i] === b[i + 1] && b[i] === a[i + 1] && a.slice(i + 2) === b.slice(i + 2))
    );
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}

const aliases: Record<string, string[]> = {
  assetflow: ["assetflow", "asset flow", "asset tracking", "asset management", "rbac"],
  "nemo-ai-chatbot": ["nemo", "chatbot", "chat bot"],
  "pingback-realtime-chat": ["pingback", "ping back", "group chat", "real time chat", "realtime chat"],
  "ipl-win-predictor": ["ipl", "cricket", "win predictor", "monte carlo"],
  "web-scraper-extract01": ["scraper", "scraping", "extract01", "extract 01", "csv"],
  "gym-management-system": ["gym", "fitness", "membership", "stripe"],
};

const certificateNoise = new Set(
  (
    "a all an and any are about available can certificate certificates certification certifications " +
    "credential credentials did do does earned file files for from get give drive has have he " +
    "his i in is issued link links list many me my of on open please portfolio preview sanjeevan show tell the " +
    "there to what when where which who with you your how completed received by " +
    "see find navigate take jump scroll view share"
  ).split(" "),
);

function certificateAnswer(tokens: string[]): Answer {
  const terms = tokens
    .filter((token) => !certificateNoise.has(token) && token.length > 1)
    .map((term) => term.replace(/^(workshop|hackathon|course|internship|event)s$/, "$1"));
  const match = (label: string) => {
    const words = normalize(label).split(" ");
    return terms.every((term) =>
      words.some((word) => word === term || word === term + "s" || (term.length >= 5 && similar(word, term))),
    );
  };
  const matches = certificates.filter((c) => match([c.title, c.category, certificateInfo(c)].join(" ")));
  const actions: Action[] = [section("Certificates", "certificates")];
  if (!matches.length) {
    const other = additionalTraining.filter((c) => match([c.title, c.organization, c.date].join(" ")));
    return {
      text: other.length
        ? "Listed without a Drive file\n" +
          other.map((c) => [c.title, c.organization, c.date].join(" · ")).join("\n")
        : "I couldn’t find a matching certificate in the portfolio. Try an issuer, course or event name.",
      actions,
    };
  }
  const headings = matches.slice(0, 5).map((c) => [c.title, certificateInfo(c)].join(" · "));
  if (matches.length <= 5) {
    for (const item of matches) actions.push({ label: item.title, url: item.credential });
  } else {
    actions.push({ label: "Drive folder", url: certificateFolder });
  }
  const count = matches.length === 1 ? "1 certificate" : matches.length + " certificates";
  return {
    text:
      count + " on Google Drive" + (matches.length > 5 ? " · Showing 5" : "") + "\n" + headings.join("\n"),
    actions,
  };
}

export function answer(question: string, previous?: string): Answer {
  const q = normalize(question);
  const tokens = q.split(" ");
  const exact = (term: string) => (" " + q + " ").includes(" " + term + " ");
  const has = (...terms: string[]) =>
    terms.some(
      (term) =>
        exact(term) || (term.length >= 6 && !term.includes(" ") && tokens.some((t) => similar(t, term))),
    );
  const named = projects.filter((p) => has(...aliases[p.slug]));
  const last = projects.find((p) => p.slug === previous);
  const follow =
    last &&
    !has("projects", "skills", "recommend", "compare") &&
    has(
      "it",
      "its",
      "that project",
      "this project",
      "architecture",
      "stack",
      "features",
      "demo",
      "repo",
      "source",
      "how does",
      "github link",
    );
  const details = named[0] ?? (follow ? last : undefined);
  const results = (list: Project[], intro: string): Answer => ({
    text: intro + "\n" + list.map((p) => p.title + " — " + p.description).join("\n\n"),
    actions: list.map(projectLink),
    subject: list[0]?.slug,
  });
  if (
    has(
      "salary",
      "age",
      "birthday",
      "dob",
      "wages",
      "favourite",
      "favorite",
      "married",
      "rates",
      "price",
      "gpa scale",
      "gender",
      "religion",
      "password",
    )
  )
    return {
      text: "That information isn’t listed in the portfolio. You can ask Sanjeevan directly.",
      actions: [section("Contact", "contact")],
    };
  if (has("resume", "cv", "curriculum vitae"))
    return { text: "Sanjeevan’s résumé is available as a PDF.", actions: [resume] };
  if (
    has(
      "certificate",
      "certificates",
      "certification",
      "certifications",
      "credential",
      "credentials",
      "hackathon",
      "hackathons",
      "workshop",
      "workshops",
      "hackace",
      "hacknima",
      "prasunethon",
      "morrow",
      "kaggle",
      "coursera",
      "aws",
      "hackerrank",
      "oracle",
      "udemy",
    ) &&
    !["open certificates", "go to certificates", "open credentials"].includes(q)
  ) {
    return certificateAnswer(q.replace(/\bgoogle drive\b/g, "").split(" "));
  }
  if (has("how many years", "years of experience", "how long"))
    return {
      text: `The portfolio lists ${profile.stats.yearsExperience} years building software. His project work dates from ${experiences.find((e) => e.type === "project")?.period}.`,
      actions: [section("Work history", "experience")],
    };
  if (has("navigation", "navigate", "go to", "take me", "jump to", "open", "scroll to")) {
    const destination = [
      ["home", "hero", "initialization"],
      ["about", "about", "identity"],
      ["skills", "skills", "knowledge"],
      ["projects", "projects", "laboratory"],
      ["experience", "experience", "archive"],
      ["game", "client-challenge", "simulation"],
      ["contact", "contact", "gateway"],
      ["certificates", "certificates", "credentials"],
      ["achievements", "achievements", "stats"],
    ].find(([title, , alias]) => has(title, alias));
    if (destination && !named.length)
      return {
        text: "Here’s the requested section.",
        actions: [section("Go to " + destination[0], destination[1])],
      };
  }
  if (
    has(
      "contact",
      "email",
      "mail",
      "phone",
      "reach",
      "hire",
      "call",
      "availability",
      "location",
      "live in",
      "address",
      "get in touch",
    ) ||
    (!named.length &&
      has("available for", "is he available", "where is", "where does he live", "based", "mobile number"))
  )
    return {
      text: `Sanjeevan is based in ${profile.location}. He’s open to freelance and full-time opportunities.\n${profile.email}\n${profile.phone}`,
      actions: [
        section("Contact form", "contact"),
        { label: "Email Sanjeevan", url: "mailto:" + profile.email },
      ],
    };
  if (has("sprint", "game", "arena", "play", "challenge"))
    return {
      text: "Try six software architecture briefs based on Sanjeevan’s projects.",
      actions: [section("Play Client Brief Sprint", "client-challenge")],
    };
  if (
    has(
      "education",
      "degree",
      "school",
      "university",
      "graduation",
      "graduating",
      "graduate",
      "cgpa",
      "college",
      "study",
      "studies",
      "coursework",
      "studying",
      "academic",
      "qualification",
    )
  )
    return {
      text:
        `${profile.education} at ${profile.university}, class of ${profile.graduationYear}. CGPA: ${profile.cgpa}.\n` +
        (has("school")
          ? education
              .slice(0, 2)
              .map((e) => e.level + " · " + e.school + " · " + e.year)
              .join("\n")
          : "Coursework includes " + education.at(-1)?.coursework?.join(", ") + "."),
      actions: [section("Developer identity", "about")],
    };
  if (
    !named.length &&
    has(
      "experience",
      "intern",
      "internship",
      "internships",
      "career",
      "inamigos",
      "internpe",
      "infotact",
      "vedhu",
      "freelance",
      "employment",
      "worked",
      "work history",
      "fiverr",
    )
  ) {
    const list = experiences.filter(
      (e) => (e.company && has(normalize(e.company).split(" ")[0])) ||
        (has("vedhu") && e.company?.includes("Vedhu")) || (has("freelance") && e.type === "freelance") ||
        (e.type === "internship" && has(normalize(e.title).replace(/ intern$/, ""))) ||
        (has("ml") && e.title === "Machine Learning Intern"),
    );
    const jobs = list.length
      ? list
      : experiences.filter((e) => !has("intern", "internship", "internships") || e.type === "internship");
    return {
      text: jobs.map((e) => [
        [e.title, e.company, e.period].filter(Boolean).join(" · "),
        e.description,
      ].filter(Boolean).join("\n")).join("\n\n"),
      actions: [
        section("Work history", "experience"),
        ...jobs.flatMap((job) => job.certificate
          ? [{ label: job.certificate.organization + " certificate", url: job.certificate.credential }]
          : []),
        ...(has("fiverr", "freelance") ? [{ label: "Fiverr", url: profile.fiverr }] : [resume]),
      ],
    };
  }
  if (has("future projects", "planned", "roadmap", "upcoming"))
    return { text: "Listed as future projects\n" + futureProjects.join("\n") };
  if (has("services", "offer", "offerings", "help my business", "what can he do"))
    return {
      text: "Services include " + services.map((s) => s.title).join(", ") + ".",
      actions: [section("Services", "services"), section("Contact", "contact")],
    };
  if (named.length > 1) return results(named, "Here’s how those projects differ.");
  if (details) {
    const flow = studies[details.slug].steps.map(([name, text]) => name + " — " + text).join("\n");
    const unavailable =
      !details.live && has("demo", "live", "website")
        ? "No verified live demo is available."
        : !details.github && has("github", "source", "repo", "repository")
          ? "No public repository is linked."
          : "";
    return {
      text:
        details.title +
        "\n" +
        (has("architecture", "explain", "flow", "how", "designed", "system design")
          ? flow
          : has("feature", "features")
            ? details.features?.join("\n")
            : details.description) +
        "\n\nStack: " +
        details.tech.join(", ") +
        "." +
        (unavailable ? "\n\n" + unavailable : ""),
      subject: details.slug,
      actions: [
        projectLink(details),
        ...(details.github ? [{ label: details.githubLabel ?? "GitHub", url: details.github }] : []),
        ...(details.live ? [{ label: "Live demo", url: details.live }] : []),
      ],
    };
  }
  const social = socials.find((s) => exact(s.name.toLowerCase()) || (s.name === "Twitter" && exact("x")));
  if (social)
    return {
      text: "Sanjeevan’s " + social.name + " profile is linked here.",
      actions: [{ label: social.name, url: social.url }],
    };
  if (has("achievements", "stats", "how many", "accomplishments"))
    return {
      text: `${profile.stats.projects} projects shipped, ${profile.stats.technologies} technologies explored, ${profile.stats.certificates} certificates on Drive and ${profile.stats.yearsExperience} years building. The portfolio features ${projects.length} projects.`,
      actions: [section("Achievements", "achievements")],
    };
  const skill = Object.keys(applications).find((name) =>
    normalize(name)
      .split(" ")
      .filter(
        (t) =>
          t.length > 2 &&
          !["css", "api", "pages", "github", "engineering", "automation", "atlas", "pipelines"].includes(t),
      )
      .some((t) => has(t)),
  );
  const askWork = has(
    "project",
    "projects",
    "examples",
    "recommend",
    "portfolio work",
    "built",
    "build",
    "showcase",
    "relevant",
    "role",
    "hiring",
    "best",
    "suggest",
    "show me",
  );
  if (skill && !askWork) {
    const work = related(skill);
    return {
      text:
        skill +
        " — " +
        applications[skill] +
        (work.length ? "\nFeatured in " + work.map((p) => p.title).join(", ") + "." : ""),
      actions: [{ ...section("Explore " + skill, "skills"), skill }, ...work.slice(0, 2).map(projectLink)],
    };
  }
  const category = [
    {
      names: ["ai", "ml", "machine learning", "artificial intelligence", "data science"],
      ids: [2, 4],
      group: 3,
    },
    { names: ["analytics", "data", "analyst", "statistics"], ids: [4], group: 4 },
    { names: ["fullstack", "full stack"], ids: [1, 6], group: -1 },
    { names: ["frontend", "front end", "ui"], ids: [1, 5, 6], group: 0 },
    { names: ["backend", "back end", "api", "apis"], ids: [1, 2, 3], group: 1 },
    { names: ["real time", "realtime", "chat", "sockets", "websocket"], ids: [3, 1], group: -1 },
    { names: ["database", "databases", "sql"], ids: [1, 3, 6], group: 2 },
    { names: ["deployment", "devops", "hosting"], ids: [3, 5], group: 5 },
  ].find((c) => has(...c.names));
  if (
    has(
      "skills",
      "technologies",
      "tech stack",
      "tools",
      "languages",
      "expertise",
      "proficient",
      "programming",
    ) &&
    !askWork
  ) {
    const groups = category && category.group >= 0 ? [modules[category.group]] : modules;
    return {
      text: groups.map((m) => m.category + " — " + m.skills.map((s) => s.name).join(", ")).join("\n\n"),
      actions: [section("Explore skills", "skills")],
    };
  }
  if (skill && askWork) {
    const work = related(skill);
    if (!work.length)
      return {
        text:
          skill + " is listed in the skills section, but isn’t explicitly listed on any featured project.",
        actions: [section("Skills", "skills")],
      };
    return results(work, "These projects list " + skill + ".");
  }
  if (category)
    return results(
      projects.filter((p) => category.ids.includes(p.id)),
      "For that interest, start here.",
    );
  if (askWork || has("work", "lab", "portfolio", "repos"))
    return {
      text:
        "Featured projects include " +
        projects.map((p) => p.title).join(", ") +
        ". Ask for a technology, project name or architecture.",
      actions: [section("Browse projects", "projects"), ...projects.map(projectLink)],
    };
  if (
    ["hello", "hi", "hey", "about", "home", "help", "sanjeevan", "tell me more"].includes(q) ||
    has(
      "who is he",
      "who are you",
      "about him",
      "about you",
      "about sanjeevan",
      "who is sanjeevan",
      "introduce",
      "background",
      "summary",
      "yourself",
    )
  )
    return {
      text: profile.name + " · " + profile.roles.join(", ") + ".\n" + profile.bio,
      actions: [section("About", "about"), resume, section("Home", "hero")],
    };
  return {
    text: "I couldn’t find that in Sanjeevan’s portfolio. Try a project name, technology, education or internship question.",
    actions: [section("Browse projects", "projects"), section("Technical skills", "skills")],
  };
}
