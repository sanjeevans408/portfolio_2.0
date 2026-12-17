import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Expand, Github, Layers3 } from "lucide-react";
import { projects as local, type Project } from "../../data/projects";
import { CARD_ACCENTS, categories, studies } from "../../data/lab";
import { apiUrl } from "../../lib/api";
import { useNexus, useStill } from "../../lib/nexus";
import Section from "../common/Section";
import Dialog from "../common/Dialog";

function Preview({ project }: { project: Project }) {
  const [error, fail] = useState(false);
  if (error)
    return (
      <div className="mock analytics">
        <Layers3 />
        {project.title}
        <small>Preview unavailable</small>
      </div>
    );
  if (![1, 4].includes(project.id)) {
    return (
      <img
        loading="lazy"
        src={project.image}
        alt={project.title + " interface"}
        onError={() => fail(true)}
      />
    );
  }
  const analytics = project.id === 4;
  return (
    <div
      className={"mock " + (analytics ? "analytics" : "")}
      aria-label={project.title + " interface concept"}
    >
      <div className="mock-nav">
        <Layers3 size={19} />
        {analytics ? "IPL / Analytics" : project.title}
        <small>UI concept</small>
      </div>
      <div className="mock-content">
        <span>{analytics ? "Historical match data" : "Asset overview"}</span>
        {analytics ? (
          <svg viewBox="0 0 400 100" aria-hidden>
            <path
              fill="#9d8cff25"
              stroke="#bba5ff"
              strokeWidth="2"
              d="M0 80L35 54L73 73L109 40L146 60L178 34L215 46L260 15L312 43L360 22L400 13V100H0Z"
            />
            <path
              stroke="#65f5e2"
              strokeWidth="2"
              fill="none"
              d="M0 35L35 65L73 31L109 59L146 45L178 73L215 60L260 81L312 60L360 78L400 88"
            />
          </svg>
        ) : (
          ["Laptops", "Workstations", "Monitors"].map((v, i) => (
            <div className="mock-row" key={v}>
              {v}
              <i style={{ width: 55 - i * 12 + "%" }} />
              <b>{["In use", "Available", "In use"][i]}</b>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function StudyPanel({ project }: { project: Project }) {
  const [step, select] = useState(0);
  const study = studies[project.slug];
  return (
    <details className="study">
      <summary>
        Explore case study <ChevronDown size={18} />
      </summary>
      {study && (
        <>
          <h4>Problem</h4>
          <p>{study.problem}</p>
        </>
      )}
      <h4>Solution</h4>
      <p>{project.description}</p>
      {study && (
        <>
          <h4>System architecture</h4>
          <div className="pipeline">
            {study.steps.map(([label], i) => (
              <button key={label} aria-pressed={step === i} onClick={() => select(i)}>
                {label}
              </button>
            ))}
          </div>
          <p aria-live="polite">{study.steps[step][1]}</p>
        </>
      )}
      <h4>Features</h4>
      <ul>
        {project.features?.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    </details>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [expanded, open] = useState(false);
  const recruiter = useNexus((s) => s.recruiter);
  const still = useStill();
  return (
    <div className="project-card panel">
      <button
        className="preview"
        aria-label={"Preview " + project.title}
        onClick={() => open(true)}
        onPointerMove={(e) => {
          if (still || e.pointerType !== "mouse") return;
          const b = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.transform = `perspective(800px) rotateY(${(e.clientX - b.left - b.width / 2) * 0.019}deg) rotateX(${(e.clientY - b.top - b.height / 2) * -0.025}deg)`;
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.transform = "";
        }}
      >
        {recruiter ? (
          <>
            Preview <Expand size={15} />
          </>
        ) : (
          <>
            <Preview project={project} />
            <span className="expand">
              <Expand size={17} />
            </span>
          </>
        )}
      </button>
      <div className="project-info">
        <span className="micro" style={{ color: CARD_ACCENTS[(project.id - 1) % CARD_ACCENTS.length] }}>
          {project.category === "ml" ? "Educational sports analytics" : categories[project.category]}
        </span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="chips">
          {project.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="project-links">
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="text-link">
              Live demo <ArrowUpRight size={16} />
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="text-link">
              <Github size={16} /> {project.githubLabel ?? "GitHub"}
            </a>
          )}
        </div>
      </div>
      <StudyPanel project={project} />
      {expanded && (
        <Dialog title="project preview" close={() => open(false)}>
          <h3>{project.title}</h3>
          <div className="zoom">
            <Preview project={project} />
          </div>
        </Dialog>
      )}
    </div>
  );
}

function useProjects() {
  const [list, update] = useState(local);
  useEffect(() => {
    if (import.meta.env.PROD && !import.meta.env.VITE_API_BASE_URL) return;
    const controller = new AbortController();
    // Retain bundled case studies even if the optional API returns a partial catalog.
    const load = async () => {
      if (!navigator.onLine) return;
      try {
        const response = await fetch(apiUrl("/api/projects"), { signal: controller.signal });
        if (!response.ok) return;
        const rows: Project[] = await response.json();
        if (!Array.isArray(rows)) return;
        const merged = new Map(local.map((p) => [p.id, p]));
        for (const p of rows) {
          if (
            !p ||
            !Number.isInteger(p.id) ||
            typeof p.title !== "string" ||
            typeof p.description !== "string" ||
            typeof p.image !== "string" ||
            !Array.isArray(p.tech) ||
            !p.tech.every((t) => typeof t === "string") ||
            (p.features !== undefined &&
              (!Array.isArray(p.features) || !p.features.every((f) => typeof f === "string"))) ||
            (p.githubLabel !== undefined && typeof p.githubLabel !== "string") ||
            ![p.github, p.live].every(
              (url) => !url || (typeof url === "string" && /^https?:\/\//i.test(url)),
            )
          )
            continue;
          const original = merged.get(p.id);
          merged.set(p.id, {
            ...p,
            // Existing database rows can still have retired links from older seeds.
            github: original ? original.github : p.github,
            githubLabel: original ? original.githubLabel : p.githubLabel,
            live: original ? original.live : p.live,
            slug: original?.slug ?? "project-" + p.id,
            category: original?.category ?? "tools",
            image: original?.image ?? p.image,
            features: p.features?.length ? p.features : original?.features,
          });
        }
        update([...merged.values()]);
      } catch {
        /* Local projects are always available. */
      }
    };
    const timer = window.setTimeout(() => void load(), 500);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);
  return list;
}

export default function Projects() {
  const { project, recruiter, set } = useNexus();
  const list = useProjects();
  const [filter, choose] = useState("all");
  const drag = useRef<[number, number] | null>(null);
  const dragged = useRef(false);
  const visible = filter === "all" ? list : list.filter((p) => p.category === filter);
  const index = visible.findIndex((p) => p.slug === project);
  const items = index < 0 ? list : visible;
  const current = Math.max(
    0,
    items.findIndex((p) => p.slug === project),
  );
  const move = (n: number) => set({ project: items[(current + n + items.length) % items.length].slug });
  function endDrag(x: number, y: number) {
    if (!drag.current) return;
    const dx = x - drag.current[0];
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(y - drag.current[1])) {
      dragged.current = true;
      move(dx > 0 ? -1 : 1);
    }
    drag.current = null;
  }
  useEffect(() => {
    if (index < 0) choose("all");
  }, [index]);
  return (
    <Section id="projects" index="04" label="Project laboratory" title="Selected projects">
      <div className="project-tools">
        <div className="chips">
          {Object.entries({ all: "All projects", ...categories }).map(([id, label]) => (
            <button
              key={id}
              aria-pressed={filter === id}
              onClick={() => {
                choose(id);
                set({ project: list.find((p) => id === "all" || p.category === id)!.slug });
              }}
            >
              {label}
            </button>
          ))}
        </div>
        {!recruiter && items.length > 1 && (
          <div className="arrows">
            <button className="circle" onClick={() => move(-1)} aria-label="Previous project">
              <ArrowLeft size={18} />
            </button>
            <span aria-live="polite">
              {current + 1} / {items.length}
            </span>
            <button className="circle" onClick={() => move(1)} aria-label="Next project">
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
      {recruiter ? (
        <div className="recruiter-projects">
          {[items[current], ...items.filter((_, i) => i !== current)].map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      ) : (
        <>
          <div
            className="carousel"
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Projects. Use arrow keys to browse."
            onKeyDown={(e) => {
              if (e.currentTarget.querySelector("dialog[open]")) return;
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                e.currentTarget.focus({ preventScroll: true });
                move(e.key === "ArrowRight" ? 1 : -1);
              }
            }}
            onDragStart={(e) => e.preventDefault()}
            onMouseDown={(e) => {
              dragged.current = false;
              if (e.button === 0 && !(e.target as Element).closest("dialog,details,a"))
                drag.current = [e.clientX, e.clientY];
            }}
            onMouseLeave={() => {
              drag.current = null;
            }}
            onMouseUp={(e) => endDrag(e.clientX, e.clientY)}
            onClickCapture={(e) => {
              if (dragged.current && e.detail > 0) {
                e.preventDefault();
                e.stopPropagation();
              }
              dragged.current = false;
            }}
            onTouchStart={(e) => {
              if (!(e.target as Element).closest("dialog"))
                drag.current = [e.touches[0].clientX, e.touches[0].clientY];
            }}
            onTouchEnd={(e) => {
              endDrag(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
            }}
          >
            {!recruiter &&
              items.length > 1 &&
              [-1, 1].map((offset) => {
                const p = items[(current + offset + items.length) % items.length];
                return (
                  <button
                    className={"side-card panel " + (offset < 0 ? "prev" : "next")}
                    key={offset}
                    aria-label={"Show " + p.title}
                    onClick={() => move(offset)}
                    tabIndex={-1}
                  >
                    <Preview key={p.id} project={p} />
                    <b>{p.title}</b>
                  </button>
                );
              })}
            <ProjectCard key={items[current].id} project={items[current]} />
          </div>
          <div className="project-index">
            {items.map((item, i) => (
              <button key={item.id} aria-pressed={i === current} onClick={() => move(i - current)}>
                {item.title.split(" — ")[0]}
              </button>
            ))}
          </div>
        </>
      )}
    </Section>
  );
}
