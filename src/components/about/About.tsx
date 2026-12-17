import { GraduationCap, MapPin, ArrowUpRight } from "lucide-react";
import { profile } from "../../data/profile";
import { achievements } from "../../data/achievements";
import { education } from "../../data/experience";
import { services } from "../../data/services";
import Section from "../common/Section";

export default function About() {
  return (
    <Section id="about" index="02" label="Developer identity" title="About me">
      <div className="identity">
        <div className="panel portrait">
          <img loading="lazy" src={profile.profileImage} alt={profile.name} />
          <span>
            <MapPin size={15} />
            {profile.location}
          </span>
        </div>
        <div className="panel about-info">
          <h3>{profile.name}</h3>
          <p>{profile.bio}</p>
          <details>
            <summary>Career objective</summary>
            <p>{profile.objective}</p>
          </details>
        </div>
        <div className="panel education">
          <GraduationCap size={25} />
          <h4>{profile.education}</h4>
          <p>{profile.university}</p>
          <span>
            Class of {profile.graduationYear} · CGPA {profile.cgpa}
          </span>
          <details>
            <summary>Education history</summary>
            {education.map((edu) => (
              <p key={edu.year}>
                <strong>
                  {edu.level} · {edu.year}
                </strong>
                <br />
                {edu.school}
                <br />
                {edu.coursework?.join(" · ") ?? edu.stream}
              </p>
            ))}
          </details>
        </div>
      </div>
      <div className="metrics panel" id="achievements">
        {achievements.map((item) => (
          <div key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
      <details id="services" className="services panel">
        <summary>Development services</summary>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div key={s.id}>
              <h4>{s.title}</h4>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
        <a href="#contact" className="inline-flex items-center gap-2 mt-6 text-cyan-300">
          Discuss a project <ArrowUpRight size={16} />
        </a>
      </details>
    </Section>
  );
}
