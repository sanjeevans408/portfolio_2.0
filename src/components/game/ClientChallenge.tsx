import { useState } from "react";
import { ArrowRight, Check, Gamepad2, RotateCcw, Trophy, X } from "lucide-react";
import { projects } from "../../data/projects";
import { studies } from "../../data/lab";
import { navigate } from "../../lib/nexus";
import Section from "../common/Section";

const rounds = projects.filter((p) => studies[p.slug]);
function shuffle() {
  return rounds.map((p) =>
    studies[p.slug].options
      .map((_, i) => ({ i, order: Math.random() }))
      .sort((a, b) => a.order - b.order)
      .map((item) => item.i),
  );
}

export default function ClientChallenge() {
  const [order, setOrder] = useState(shuffle);
  const [round, next] = useState(0);
  const [answers, record] = useState<number[]>([]);
  const score = answers.filter((n) => n === 0).length;
  const selected = answers[round];
  const project = rounds[round];
  const study = project && studies[project.slug];

  return (
    <Section id="client-challenge" index="07" label="Simulation arena" title="Client Brief Sprint">
      <div className="sprint">
        <div>
          <span className="micro">
            <Gamepad2 size={20} /> Architecture challenge
          </span>
          <h3>{project ? "Pick the right stack." : "Sprint complete"}</h3>
          <p>
            Read each client brief and choose the design that meets its requirements. Each round is based on
            a featured project.
          </p>
          <div className="progress">
            {rounds.map((p, i) => (
              <span
                key={p.id}
                className={
                  answers[i] === 0 ? "right" : answers[i] != null ? "wrong" : i === round ? "current" : ""
                }
              />
            ))}
          </div>
          <div className="flex justify-between">
            <b>{project ? "Brief " + (round + 1) + " of " + rounds.length : "All briefs reviewed"}</b>
            <b>
              Score {score} / {rounds.length}
            </b>
          </div>
          <button
            className="text-link mt-6"
            onClick={() => {
              next(0);
              record([]);
              setOrder(shuffle());
            }}
          >
            <RotateCcw size={16} />
            {project ? "Restart" : "Play again"}
          </button>
        </div>
        <div className="panel choices" aria-live="polite">
          {!project ? (
            <>
              <Trophy size={40} className="text-cyan-300" />
              <h3>
                {score} of {rounds.length} correct
              </h3>
              {rounds.map((p, i) => (
                <button className="text-link" key={p.id} onClick={() => navigate("projects", p.slug)}>
                  {answers[i] === 0 ? <Check size={16} /> : <X className="text-rose-300" size={16} />}{" "}
                  Review {p.title} <ArrowRight size={16} />
                </button>
              ))}
            </>
          ) : (
            <>
              <h4>{study.brief}</h4>
              {order[round].map((id, i) => (
                <button
                  className={
                    "choice " +
                    (selected == null ? "" : id === 0 ? "right" : id === selected ? "wrong" : "")
                  }
                  key={project.slug + id}
                  disabled={selected != null}
                  onClick={() => record([...answers, id])}
                >
                  <span>{String.fromCharCode(65 + i)}</span>
                  {study.options[id][0]}
                  {selected != null &&
                    (id === 0 ? <Check size={18} /> : id === selected ? <X size={18} /> : null)}
                </button>
              ))}
              {selected != null && (
                <div className="feedback">
                  <b>
                    {selected === 0 ? "Correct" : "Try a different architecture"} · {project.title}
                  </b>
                  {selected !== 0 && <p>{study.options[selected][1]}</p>}
                  <p>{study.options[0][1]}</p>
                  <button className="btn primary mt-5" onClick={() => next(round + 1)}>
                    {round + 1 === rounds.length ? "See results" : "Next brief"}
                    <ArrowRight size={17} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </Section>
  );
}
