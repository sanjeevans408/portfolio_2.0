import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  AudioLines,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { answer, type Action, type Answer } from "../../lib/knowledge";
import { navigate, useNexus } from "../../lib/nexus";
import Dialog from "../common/Dialog";
import Section from "../common/Section";

const prompts = [
  "Recommend AI projects",
  "Explain AssetFlow’s architecture",
  "Where did he intern?",
  "Show his certificates",
  "Open résumé",
];
const welcome: Answer = {
  text: "Hi, I’m Sanjeev Ai. Ask about Sanjeevan’s work or tell me what you’re hiring for.",
};
type Entry = Answer & { question?: string };
const historyKey = "nexus.conversation.v1";
function fromSession(): Entry[] {
  try {
    const questions = JSON.parse(sessionStorage.getItem(historyKey) ?? "[]");
    const entries: Entry[] = [welcome];
    for (const question of questions)
      entries.push({ question, ...answer(question, entries.at(-1)?.subject) });
    return entries;
  } catch {
    return [welcome];
  }
}

function Orb() {
  return (
    <span className="agent-orb" aria-hidden>
      <i />
    </span>
  );
}

export function IntelligenceCenter() {
  const set = useNexus((s) => s.set);
  return (
    <Section id="agent" index="06" label="Intelligence center" title="Meet Sanjeev Ai">
      <div className="panel agent-feature">
        <Orb />
        <div>
          <h3>What would you like to know?</h3>
          <p>
            Find a project that fits your team, explore an architecture or ask about my background. Answers
            come from local portfolio data, even offline.
          </p>
          <button className="btn primary" onClick={() => set({ agent: true })}>
            Ask Sanjeev Ai <Sparkles size={17} />
          </button>
        </div>
      </div>
    </Section>
  );
}

function Link({ action, close }: { action: Action; close: () => void }) {
  if (action.url)
    return (
      <a href={action.url} target="_blank" rel="noreferrer">
        {action.label}
        <ArrowUpRight size={13} />
      </a>
    );
  return (
    <button
      onClick={() => {
        close();
        if (action.skill) useNexus.getState().set({ skill: action.skill });
        if (action.section === "services") document.getElementById("services")?.setAttribute("open", "");
        navigate(action.section!, action.project);
      }}
    >
      {action.label}
      <ArrowUpRight size={13} />
    </button>
  );
}

export default function PortfolioAgent() {
  const { agent, set } = useNexus();
  const [input, type] = useState("");
  const [wide, expand] = useState(false);
  const [speak, voice] = useState(false);
  const [entries, update] = useState<Entry[]>(fromSession);
  const log = useRef<HTMLDivElement>(null);
  const question = useRef<HTMLInputElement>(null);
  const speech = window.speechSynthesis;
  const close = () => {
    set({ agent: false });
    if (speak) speech?.cancel();
  };

  useEffect(() => {
    if (!agent) return;
    question.current?.focus({ preventScroll: true });
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [agent, entries]);
  useEffect(() => {
    try {
      sessionStorage.setItem(historyKey, JSON.stringify(entries.slice(1).map((e) => e.question)));
    } catch {
      /* History still works in memory when browser storage is unavailable. */
    }
  }, [entries]);

  function send(text: string) {
    const q = text.trim();
    if (!q) return;
    const result = answer(q, entries.at(-1)?.subject);
    update([...entries, { question: q, ...result }]);
    type("");
    if (speak && speech) {
      speech.cancel();
      speech.speak(new SpeechSynthesisUtterance(result.text));
    }
  }
  return (
    <>
      <button className="launch-agent" aria-label="Ask Sanjeev Ai" onClick={() => set({ agent: true })}>
        <Orb />
        <span>Ask Sanjeev Ai</span>
        <AudioLines size={17} />
      </button>
      {agent && (
        <Dialog title="Sanjeev Ai" close={close} className={"chat" + (wide ? " wide" : "")}>
          <div className="chat-header">
            <Orb />
            <div>
              <h4>Sanjeev Ai</h4>
              <small>Local portfolio data</small>
            </div>
            {speech && (
              <button
                aria-label={speak ? "Mute answers" : "Read answers aloud"}
                aria-pressed={speak}
                onClick={() => {
                  if (speak) speech.cancel();
                  voice(!speak);
                }}
              >
                {speak ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
            )}
            <button
              className="resize-chat"
              aria-label={wide ? "Shrink chat" : "Expand chat"}
              onClick={() => expand(!wide)}
            >
              {wide ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
            </button>
          </div>
          <div className="messages" ref={log} role="log" aria-label="Conversation">
            {entries.map((entry, i) => (
              <div key={i}>
                {entry.question && <p className="query">{entry.question}</p>}
                <p>{entry.text}</p>
                {entry.actions && (
                  <div className="chips">
                    {entry.actions.map((a, j) => (
                      <Link action={a} close={close} key={j} />
                    ))}
                  </div>
                )}
              </div>
            ))}
            {entries.length === 1 && (
              <div className="suggestions">
                {prompts.map((p) => (
                  <button key={p} onClick={() => send(p)}>
                    {p}
                    <ArrowUpRight size={15} />
                  </button>
                ))}
              </div>
            )}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <button
              type="button"
              aria-label="Clear conversation"
              onClick={() => {
                if (speak) speech.cancel();
                update([welcome]);
                type("");
              }}
            >
              <RotateCcw size={17} />
            </button>
            <input
              ref={question}
              value={input}
              onChange={(e) => type(e.target.value)}
              placeholder="Ask about the portfolio…"
              aria-label="Question"
              maxLength={500}
            />
            <button type="submit" aria-label="Send question" disabled={!input.trim()}>
              <Send size={18} />
            </button>
          </form>
        </Dialog>
      )}
    </>
  );
}
