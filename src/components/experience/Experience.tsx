import { BriefcaseBusiness, ExternalLink } from "lucide-react";
import { experiences } from "../../data/experience";
import Section from "../common/Section";
import Certificates from "../certificates/Certificates";

export default function Experience() {
  return (
    <Section id="experience" index="05" label="Experience archive" title="Experience & credentials">
      <div className="archive">
        <div className="panel career">
          <h3>
            <BriefcaseBusiness /> Work history
          </h3>
          {experiences.map((e) => (
            <article key={e.id}>
              {(e.period || e.location) && <span>{[e.period, e.location].filter(Boolean).join(" · ")}</span>}
              <h4>{e.title}</h4>
              {e.company && <b>{e.company}</b>}
              {e.description && <p>{e.description}</p>}
              {e.bullets.length > 0 && <details>
                <summary>Responsibilities</summary>
                <ul>
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </details>}
              {e.certificate && (
                <a className="text-link" href={e.certificate.credential} target="_blank" rel="noreferrer"
                  aria-label={e.company + " internship certificate"}>
                  Internship certificate <ExternalLink size={14} />
                </a>
              )}
            </article>
          ))}
        </div>
        <Certificates />
      </div>
    </Section>
  );
}
