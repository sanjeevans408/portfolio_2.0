import { useEffect, type ReactNode } from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { useNexus, useStill } from "../lib/nexus";

export default function MainLayout({ children }: { children: ReactNode }) {
  const still = useStill();
  const recruiter = useNexus((s) => s.recruiter);
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
    const update = () => {
      const current = sections.findLast((el) => el.getBoundingClientRect().top < innerHeight * 0.38);
      const id =
        innerHeight + scrollY >= document.documentElement.scrollHeight - 3
          ? "contact"
          : (current?.id ?? "hero");
      if (id !== useNexus.getState().section) useNexus.getState().set({ section: id });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [recruiter]);

  useEffect(() => {
    document.documentElement.classList.toggle("still", still);
    if (still) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        gsap.to(".core-stage", {
          yPercent: 16,
          scale: 0.84,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 0.5 },
        });
        gsap.utils.toArray<HTMLElement>("main > section:not(#hero) > .wrap").forEach((el) => {
          gsap.from(el, {
            y: 34,
            opacity: 0.38,
            ease: "power1.out",
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 72%", scrub: true },
          });
        });
      });
      const observer = new ResizeObserver(() => ScrollTrigger.refresh());
      observer.observe(document.querySelector("main")!);
      cleanup = () => {
        observer.disconnect();
        context.revert();
      };
    });
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [still]);

  return (
    <div className={recruiter ? "recruiter" : "immersive"}>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
