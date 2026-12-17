import { Component, lazy, Suspense, useRef, useState, type ReactNode } from "react";
import { SiMongodb, SiPython, SiReact, SiTypescript } from "react-icons/si";
import { MoveHorizontal } from "lucide-react";
import { navigate, useNexus } from "../../lib/nexus";

const Core = lazy(() => import("./NeuralCore"));
const nodes = [
  [SiReact, "React.js"],
  [SiPython, "Python"],
  [SiTypescript, "TypeScript"],
  [SiMongodb, "MongoDB Atlas"],
] as const;

class GraphicsBoundary extends Component<{ children: ReactNode }, { error: boolean }> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? null : this.props.children;
  }
}

// The illustration stays in place during the WebGL import and on devices without it.
function StillCore() {
  return (
    <svg viewBox="-200 -200 400 400" className="still-core" aria-hidden>
      <defs>
        <linearGradient id="plasma" x2="1" y2=".36">
          <stop stopColor="#76ffef" />
          <stop offset=".48" stopColor="#38aeff" />
          <stop offset="1" stopColor="#bc87ff" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#plasma)">
        {Array.from({ length: 125 }, (_, i) => (
          <ellipse
            key={i}
            rx={142 + 9 * Math.sin(i * 0.33)}
            ry={84 + Math.cos(i * 0.09) * 47}
            transform={`rotate(${i * 1.44})`}
            strokeWidth=".9"
            opacity=".5"
          />
        ))}
      </g>
    </svg>
  );
}

export type CoreInput = { x: number; y: number; angle: number; pulse: number; scroll: number };

export default function CoreStage({ active, role }: { active: boolean; role: number }) {
  const input = useRef<CoreInput>({ x: 0, y: 0, angle: 0, pulse: 0, scroll: 0 });
  const dragging = useRef<number | null>(null);
  const [ready, setReady] = useState(false);
  const [spin, setSpin] = useState(0);
  const [supported] = useState(() => {
    try {
      return !!document.createElement("canvas").getContext("webgl2");
    } catch {
      return false;
    }
  });
  const set = useNexus((s) => s.set);
  const rotate = (amount: number) => {
    input.current.angle += amount;
    input.current.pulse = 1;
    if (!ready || !active) setSpin(input.current.angle);
  };

  return (
    <div className="core-stage">
      <div className="core-halo" aria-hidden />
      <div
        className="core-control"
        role="button"
        tabIndex={0}
        aria-label="Rotate AI core. Drag or use the left and right arrow keys."
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight", "Enter", " "].includes(e.key)) {
            e.preventDefault();
            rotate(e.key === "ArrowLeft" ? -0.45 : 0.45);
          }
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          dragging.current = e.clientX;
          input.current.pulse = 1;
        }}
        onPointerMove={(e) => {
          if (dragging.current !== null) {
            rotate((e.clientX - dragging.current) * 0.012);
            dragging.current = e.clientX;
          }
        }}
        onPointerUp={() => {
          if (dragging.current !== null) rotate(0.12);
          dragging.current = null;
        }}
        onLostPointerCapture={() => {
          dragging.current = null;
        }}
      >
        {!ready && (
          <div className="fallback-core" style={{ transform: `rotate(${spin}rad)` }}>
            <StillCore />
          </div>
        )}
        {supported && (
          <GraphicsBoundary>
            <Suspense fallback={null}>
              <Core input={input} active={active} role={role} spin={spin} onReady={setReady} />
            </Suspense>
          </GraphicsBoundary>
        )}
        <div className="core-light" />
        <svg className="orbits" viewBox="-300 -300 600 600" fill="none" aria-hidden>
          {[-25, 32, -57].map((angle, i) => (
            <g key={angle} transform={`rotate(${angle})`}>
              <ellipse
                rx={284 - i * 15}
                ry={107 + i * 40}
                stroke={i === 0 ? "#7ceef5" : "#909fff"}
                strokeOpacity={i === 0 ? 0.42 : 0.25}
                strokeWidth=".8"
              />
              <ellipse
                rx={278 - i * 15}
                ry={101 + i * 40}
                stroke="#b2d7ff"
                strokeDasharray="1 7"
                strokeOpacity=".45"
              />
              <circle cx={i === 1 ? -269 : 284 - i * 15} r="3" fill={i === 1 ? "#6dfffe" : "#b59fff"} />
            </g>
          ))}
          <circle r="224" stroke="#85acff" strokeWidth=".6" strokeDasharray="1 6" opacity=".55" />
        </svg>
      </div>
      {nodes.map(([Icon, name], i) => (
        <button
          key={name}
          title={"Explore " + name}
          className={"tech-node tech-" + i}
          aria-label={"Explore " + name}
          onClick={() => {
            set({ skill: name });
            navigate("skills");
          }}
        >
          <Icon aria-hidden />
          <span>{name.replace(" Atlas", "").replace(".js", "")}</span>
        </button>
      ))}
      <div className="rotate-hint">
        <MoveHorizontal size={15} /> Drag to rotate
      </div>
    </div>
  );
}
