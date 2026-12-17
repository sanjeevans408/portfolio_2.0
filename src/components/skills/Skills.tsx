import { useRef } from "react";
import {
  ArrowUpRight,
  Boxes,
  BrainCircuit,
  ChartNoAxesCombined,
  Database,
  Monitor,
  Server,
  Workflow,
} from "lucide-react";
import Section from "../common/Section";
import { modules, applications, related } from "../../data/lab";
import { navigate, useNexus, useStill } from "../../lib/nexus";

const icons = [Monitor, Server, Database, BrainCircuit, ChartNoAxesCombined, Workflow];
const nodes = modules.map((group, i) => {
  const a = ((i - 1) * Math.PI) / 3;
  return { group, x: 50 + Math.cos(a) * 35, y: 50 + Math.sin(a) * 40 };
});

export default function Skills() {
  const { skill, set, recruiter } = useNexus();
  const still = useStill();
  const space = useRef<HTMLDivElement>(null);
  const selected = modules.find((m) => m.skills.some((s) => s.name === skill)) ?? modules[0];
  const work = related(skill);
  return (
    <Section id="skills" index="03" label="Knowledge engine" title="Technical skills">
      <div className="skill-layout">
        <div
          ref={space}
          className="network panel"
          onPointerMove={(e) => {
            if (still || e.pointerType !== "mouse") return;
            const bounds = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty(
              "--spin",
              ((e.clientX - bounds.left) / bounds.width - 0.5) * 14 + "deg",
            );
            e.currentTarget.style.setProperty(
              "--tip",
              ((e.clientY - bounds.top) / bounds.height - 0.5) * -14 + "deg",
            );
          }}
          onPointerLeave={() => {
            space.current?.style.removeProperty("--spin");
            space.current?.style.removeProperty("--tip");
          }}
        >
          <div className="constellation">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
              <polygon
                points={nodes.map((n) => n.x + "," + n.y).join(" ")}
                fill="none"
                stroke="#9d8cff66"
                strokeWidth=".22"
              />
              {nodes.map(({ group, x, y }) => (
                <line
                  key={group.category}
                  x1="50"
                  y1="50"
                  x2={x}
                  y2={y}
                  stroke={group === selected ? "#65f5e2" : "#858cf182"}
                  strokeDasharray=".7 1"
                  strokeWidth=".27"
                />
              ))}
            </svg>
            <div className="network-heart">
              <Boxes size={36} />
            </div>
            {nodes.map(({ group, x, y }, i) => {
              const Icon = icons[i];
              return (
                <button
                  key={group.category}
                  style={{ left: x + "%", top: y + "%" }}
                  aria-pressed={group === selected}
                  onClick={() => set({ skill: group.skills[0].name })}
                >
                  <Icon size={22} />
                  {group.category}
                </button>
              );
            })}
          </div>
        </div>
        <div className="skill-detail panel">
          <span className="micro">{selected.category}</span>
          <div className="chips">
            {(recruiter ? modules.flatMap((m) => m.skills) : selected.skills).map((s) => (
              <button key={s.name} aria-pressed={s.name === skill} onClick={() => set({ skill: s.name })}>
                {s.name}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <h3>{skill}</h3>
            <p>{applications[skill]}</p>
            <h4>Related projects</h4>
            {work.length ? (
              work.map((p) => (
                <button className="text-link" onClick={() => navigate("projects", p.slug)} key={p.id}>
                  {p.title} <ArrowUpRight size={15} />
                </button>
              ))
            ) : (
              <p>No featured project explicitly lists this technology.</p>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
