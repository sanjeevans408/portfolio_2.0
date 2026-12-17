import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Pause,
  Play,
} from "lucide-react";
import { profile } from "../../data/profile";
import { useNexus, useStill } from "../../lib/nexus";
import CoreStage from "./CoreStage";
import Aurora from "../common/Aurora";

export default function Hero() {
  const hero = useRef<HTMLElement>(null);
  const inView = useInView(hero);
  const reduced = useReducedMotion();
  const { recruiter, paused, agent, set } = useNexus();
  const still = useStill() || !inView || agent;
  const [role, change] = useState(0);
  useEffect(() => {
    if (still || !matchMedia("(pointer:fine)").matches) return;
    const elements = hero.current?.querySelectorAll<HTMLElement>(".magnetic");
    const follow = (event: PointerEvent) => {
      const el = event.currentTarget as HTMLElement;
      const bounds = el.getBoundingClientRect();
      el.style.transform =
        event.type === "pointerleave"
          ? ""
          : `translate(${(event.clientX - bounds.left - bounds.width / 2) * 0.09}px,${(event.clientY - bounds.top - bounds.height / 2) * 0.17}px)`;
    };
    elements?.forEach((el) => {
      el.addEventListener("pointermove", follow);
      el.addEventListener("pointerleave", follow);
    });
    return () =>
      elements?.forEach((el) => {
        el.style.transform = "";
        el.removeEventListener("pointermove", follow);
        el.removeEventListener("pointerleave", follow);
      });
  }, [still]);
  useEffect(() => {
    if (still) return;
    const timer = window.setInterval(() => change((r) => (r + 1) % profile.roles.length), 3800);
    return () => clearInterval(timer);
  }, [still]);

  return (
    <section ref={hero} id="hero" tabIndex={-1} className={inView ? "" : "dormant"}>
      {!recruiter && <Aurora />}
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="availability">
            <a href="#about" aria-label="About Sanjeevan">
              <img src={profile.profileImage} alt={profile.name} />
              <i />
            </a>
            <span>Available for work</span>
          </div>
          <h1>
            {profile.name}
            <span>.</span>
          </h1>
          <div className="role-line" aria-label={profile.roles.join(", ")}>
            {recruiter ? (
              profile.roles.join(" · ")
            ) : (
              <AnimatePresence mode="wait">
                <motion.span
                  key={role}
                  initial={still ? false : { opacity: 0, y: 9 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -9 }}
                  transition={{ duration: 0.27 }}
                >
                  {profile.roles[role]}
                  <i />
                </motion.span>
              </AnimatePresence>
            )}
          </div>
          <p>
            Engineering intelligence.
            <br />
            Building the future.
          </p>
          <div className="hero-actions flex flex-wrap gap-3">
            <a className="btn primary magnetic" href="#projects">
              View projects <ArrowUpRight size={19} />
            </a>
            <a
              className="btn secondary magnetic"
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText size={18} /> Résumé
            </a>
            <a className="btn secondary contact-compact" href="#contact" aria-label="Contact Sanjeevan">
              <Mail size={18} />
            </a>
          </div>
          <div className="hero-social flex items-center">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin />
            </a>
            <a href={"mailto:" + profile.email} aria-label="Email">
              <Mail />
            </a>
            <span />
            <MapPin size={15} />
            {profile.location}
          </div>
        </div>
        {recruiter ? (
          <div className="panel summary">
            <h3>Recruiter overview</h3>
            <p>
              {profile.education} · {profile.graduationYear}
              <br />
              {profile.university}
            </p>
            <p>React · TypeScript · FastAPI · Python · SQL · ML</p>
            <div className="flex flex-wrap gap-4">
              <a href="#skills">Skills</a>
              <a href="#experience">Experience</a>
              <a href="#contact">Contact</a>
            </div>
            <a href={"mailto:" + profile.email}>{profile.email}</a>
            <a href={profile.resume} download className="btn primary">
              <Download size={17} />
              Download résumé
            </a>
          </div>
        ) : (
          <CoreStage active={!still} role={role} />
        )}
      </div>
      {!recruiter && (
        <div className="wrap hero-foot">
          <div>
            {!reduced && (
              <button
                onClick={() => set({ paused: !paused })}
                aria-label={paused ? "Play motion" : "Pause motion"}
              >
                {paused ? <Play size={14} /> : <Pause size={14} />}
                <span>{paused ? "Resume motion" : "Pause motion"}</span>
              </button>
            )}
          </div>
          <a href="#about">
            Scroll to explore <ArrowDown size={15} />
          </a>
        </div>
      )}
    </section>
  );
}
