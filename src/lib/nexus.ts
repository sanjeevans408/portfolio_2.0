import { create } from "zustand";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export const sections = [
  ["hero", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["agent", "Agent"],
  ["client-challenge", "Play"],
  ["contact", "Contact"],
] as const;

type Nexus = {
  recruiter: boolean;
  agent: boolean;
  paused: boolean;
  section: string;
  skill: string;
  project: string;
  set: (state: Partial<Omit<Nexus, "set">>) => void;
};

export const useNexus = create<Nexus>((set) => ({
  recruiter: false,
  agent: false,
  paused: false,
  section: "hero",
  skill: "React.js",
  project: "assetflow",
  set,
}));

export function navigate(id: string, project?: string) {
  useNexus.getState().set({ agent: false, section: id, ...(project && { project }) });
  requestAnimationFrame(() => {
    const target = document.getElementById(id);
    if (!target) return;
    if (!target.contains(document.activeElement)) target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start", behavior: id === "hero" ? "instant" : "auto" });
    history.replaceState(null, "", "#" + id);
  });
}

export function useStill() {
  const reduced = useReducedMotion();
  const stopped = useNexus((s) => s.paused || s.recruiter);
  const [hidden, setHidden] = useState(document.hidden);
  useEffect(() => {
    const changed = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", changed);
    return () => document.removeEventListener("visibilitychange", changed);
  }, []);
  return stopped || hidden || !!reduced;
}
