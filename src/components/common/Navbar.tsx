import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Menu,
  Orbit,
  Sparkles,
  X,
} from "lucide-react";
import { navigate, sections, useNexus } from "../../lib/nexus";

const modes = [
  { name: "Immersive", Icon: Orbit, detail: "Interactive 3D portfolio" },
  { name: "Recruiter", Icon: BriefcaseBusiness, detail: "Quick overview and résumé" },
  { name: "AI Agent", Icon: Sparkles, detail: "Explore by conversation" },
];

export default function Navbar() {
  const [menu, show] = useState<"links" | "mode" | null>(null);
  const { section, recruiter, agent, set } = useNexus();
  const header = useRef<HTMLElement>(null);
  const current = modes[agent ? 2 : recruiter ? 1 : 0];
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) show(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu) {
        header.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
        show(null);
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menu]);
  return (
    <header className="topbar" ref={header}>
      <div className="wrap top-inner">
        <a className="brand" href="#hero" onClick={() => show(null)}>
          <img src="/sanjeev-ai.svg" alt="" />
          Sanjeev <span>Ai</span>
        </a>
        <nav aria-label="Portfolio" className={menu === "links" ? "expanded" : ""}>
          {sections.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={section === id ? "location" : undefined}
              className={["agent", "client-challenge", "contact"].includes(id) ? "mobile-link" : ""}
              onClick={() => show(null)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            className="mode-select"
            aria-expanded={menu === "mode"}
            onClick={() => show(menu === "mode" ? null : "mode")}
          >
            <current.Icon size={17} /> {current.name} <ChevronDown size={14} />
          </button>
          {menu === "mode" && (
            <div className="mode-menu panel">
              {modes.map(({ name, Icon, detail }, index) => (
                <button
                  key={name}
                  aria-pressed={current.name === name}
                  onClick={() => {
                    show(null);
                    if (index === 2) set({ agent: true });
                    else {
                      set({ recruiter: index === 1 });
                      navigate("hero");
                    }
                  }}
                >
                  <Icon size={19} />
                  <span>
                    {name} mode<small>{detail}</small>
                  </span>
                  {current.name === name && <Check size={16} />}
                </button>
              ))}
            </div>
          )}
          <a className="btn secondary nav-contact" href="#contact">
            Contact <ArrowUpRight size={16} />
          </a>
          <button
            className="nav-agent"
            aria-label="Ask Sanjeev Ai"
            onClick={() => {
              show(null);
              set({ agent: true });
            }}
          >
            <span className="agent-orb" aria-hidden>
              <i />
            </span>
          </button>
          <button
            className="hamburger"
            aria-label="Navigation menu"
            aria-expanded={menu === "links"}
            onClick={() => show(menu === "links" ? null : "links")}
          >
            {menu === "links" ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
