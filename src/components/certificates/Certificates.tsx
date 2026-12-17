import { useState } from "react";
import { Award, Expand, ExternalLink } from "lucide-react";
import { certificates, type Certificate } from "../../data/certificates";
import Dialog from "../common/Dialog";

const images = import.meta.glob("/public/images/certificates/*", { query: "?url" });

export default function Certificates() {
  const [selected, select] = useState<Certificate | null>(null);
  return (
    <div id="certificates" className="panel credentials">
      <h3>
        <Award /> Certificates
      </h3>
      {certificates.map((cert) => {
        const entry = (
          <>
            <span>
              {cert.title}
              <small>
                {cert.organization} · {cert.date}
              </small>
            </span>
          </>
        );
        return cert.preview || cert.credential || images["/public" + cert.image] ? (
          <button key={cert.id} onClick={() => select(cert)}>
            {entry}
            <Expand size={17} />
          </button>
        ) : (
          <div key={cert.id}>{entry}</div>
        );
      })}
      {selected && (
        <Dialog title="certificate preview" close={() => select(null)}>
          <h3>{selected.title}</h3>
          <p>
            {selected.organization} · {selected.date}
          </p>
          {selected.preview ? (
            <iframe className="w-full h-[58vh] my-5" src={selected.preview} title={selected.title} />
          ) : (
            selected.image && <img src={selected.image} alt={selected.title} />
          )}
          {selected.credential && (
            <a className="text-link" href={selected.credential} target="_blank" rel="noreferrer">
              Open original in Google Drive <ExternalLink size={16} />
            </a>
          )}
        </Dialog>
      )}
    </div>
  );
}
