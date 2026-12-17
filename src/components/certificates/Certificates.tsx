import { useEffect, useState } from "react";
import {
  Award,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  Expand,
  ExternalLink,
  FolderOpen,
  Presentation,
  Search,
  Trophy,
  WifiOff,
} from "lucide-react";
import {
  additionalTraining,
  categories,
  certificateFolder,
  certificateInfo,
  certificates,
  searchCertificates,
  type Certificate,
} from "../../data/certificates";
import Dialog from "../common/Dialog";

const pageSize = 6;
const icons: Record<string, typeof Award> = {
  Courses: BookOpen,
  Workshops: Presentation,
  Hackathons: Trophy,
  Internships: BriefcaseBusiness,
  Events: CalendarDays,
};

function Preview({ item, close }: { item: Certificate; close: () => void }) {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const sync = () => setOnline(navigator.onLine);
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);
  return (
    <Dialog title={item.title} close={close} className="certificate-dialog">
      <h3>{item.title}</h3>
      <p>{certificateInfo(item)}</p>
      <a className="text-link" href={item.credential} target="_blank" rel="noreferrer">
        Open in Google Drive <ExternalLink size={16} />
      </a>
      {online ? (
        <iframe src={item.preview} title={item.title} referrerPolicy="no-referrer" allowFullScreen />
      ) : (
        <p className="offline-note" role="status">
          <WifiOff size={20} /> Reconnect to preview this certificate from Google Drive.
        </p>
      )}
    </Dialog>
  );
}

export default function Certificates() {
  const [selected, select] = useState<Certificate | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(0);
  const results = searchCertificates(query, category);
  const start = page * pageSize;
  const shown = results.slice(start, start + pageSize);

  return (
    <div id="certificates" tabIndex={-1} className="panel credentials">
      <div className="certificate-heading">
        <h3>
          <Award /> Certificates <span>{certificates.length}</span>
        </h3>
        <a className="text-link" href={certificateFolder} target="_blank" rel="noreferrer">
          <FolderOpen size={16} /> Drive folder <ExternalLink size={14} />
        </a>
      </div>
      <div className="certificate-filters">
        <label>
          <Search size={17} />
          <input
            type="search"
            aria-label="Search certificates"
            placeholder="Search certificates"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(0);
            }}
          />
        </label>
        <label>
          <select
            aria-label="Certificate category"
            value={category}
            onChange={(event) => {
              setCategory(event.target.value);
              setPage(0);
            }}
          >
            <option value="">All categories</option>
            {categories.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <ChevronDown size={15} />
        </label>
      </div>
      {shown.map((item) => {
        const Icon = icons[item.category] ?? Award;
        return (
          <button
            key={item.driveId}
            className="certificate-entry"
            onClick={() => select(item)}
            aria-haspopup="dialog"
          >
            <span className="certificate-icon" data-category={item.category}>
              <Icon size={18} />
            </span>
            <span>
              {item.title}
              <small>{certificateInfo(item)}</small>
            </span>
            <Expand size={16} />
          </button>
        );
      })}
      {shown.length ? (
        <div className="certificate-pages">
          <span role="status">
            {start + 1}–{start + shown.length} of {results.length}
          </span>
          <button
            className="circle"
            aria-label="Previous certificate page"
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
          >
            <ArrowLeft size={17} />
          </button>
          <button
            className="circle"
            aria-label="Next certificate page"
            disabled={start + shown.length >= results.length}
            onClick={() => setPage(page + 1)}
          >
            <ArrowRight size={17} />
          </button>
        </div>
      ) : (
        <div className="certificate-empty">
          <p role="status">No matching certificates.</p>
          <button
            className="text-link"
            onClick={() => {
              setQuery("");
              setCategory("");
              setPage(0);
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      <details className="additional-training">
        <summary>Other training without Drive files</summary>
        <ul>
          {additionalTraining.map((item) => (
            <li key={item.title}>
              {item.title} · {item.organization} · {item.date}
            </li>
          ))}
        </ul>
      </details>
      {selected && <Preview item={selected} close={() => select(null)} />}
    </div>
  );
}
