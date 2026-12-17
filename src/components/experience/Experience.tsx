import { BriefcaseBusiness } from "lucide-react";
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
              <span>
                {e.period} · {e.location}
              </span>
              <h4>{e.title}</h4>
              <b>{e.company}</b>
              <p>{e.description}</p>
              <details>
                <summary>Responsibilities</summary>
                <ul>
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </details>
            </article>
          ))}
        </div>
        <Certificates />
      </div>
    </Section>
  );
}
