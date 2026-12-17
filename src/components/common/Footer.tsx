import { ArrowUp, ArrowUpRight } from "lucide-react";
import { socials } from "../../data/socials";
import { profile } from "../../data/profile";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <div className="flex flex-wrap gap-5">
          {socials.map((s) => (
            <a href={s.url} key={s.name} target="_blank" rel="noreferrer">
              {s.name}
              <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
        <a href="#hero">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
