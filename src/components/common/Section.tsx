import { useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

export default function Section({
  id,
  index,
  title,
  label,
  children,
}: {
  id: string;
  index: string;
  title: string;
  label: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { margin: "100px 0px" });
  return (
    <section ref={ref} id={id} tabIndex={-1} className={"chapter" + (visible ? "" : " dormant")}>
      <div className="wrap">
        <div className="eyebrow">
          <span>{index}</span>
          {label}
        </div>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}
