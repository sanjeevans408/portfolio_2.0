import { useState, type FormEvent } from "react";
import { Download, Mail, MapPin, Phone, Send } from "lucide-react";
import { profile } from "../../data/profile";
import { apiUrl } from "../../lib/api";
import Section from "../common/Section";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "fallback" | "invalid">("idle");
  const [draft, prepare] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const name = String(fields.name).trim(),
      email = String(fields.email).trim(),
      message = String(fields.message).trim();
    if (!name || !email || !message) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    try {
      const result = await fetch(apiUrl("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
        signal: AbortSignal.timeout(10000),
      });
      if (!result.ok || !(await result.json()).message) throw new Error("Unavailable");
      setStatus("success");
      form.reset();
    } catch {
      prepare(
        "mailto:" +
          profile.email +
          "?subject=" +
          encodeURIComponent("Portfolio message from " + name) +
          "&body=" +
          encodeURIComponent(name + " · " + email + "\n\n" + message),
      );
      setStatus("fallback");
    }
  }

  return (
    <Section id="contact" index="08" label="Communication gateway" title="Get in touch">
      <div className="contact-grid">
        <div>
          <p>I’m open to freelance projects and full-time opportunities.</p>
          <a href={"mailto:" + profile.email}>
            <Mail />
            {profile.email}
          </a>
          <a href={"tel:" + profile.phone.replaceAll(" ", "")}>
            <Phone />
            {profile.phone}
          </a>
          <span>
            <MapPin />
            {profile.location}
          </span>
          <a className="btn secondary" href={profile.resume} download>
            <Download size={16} /> Download résumé
          </a>
        </div>
        <form className="panel" onSubmit={submit} onChange={() => setStatus("idle")}>
          <fieldset disabled={status === "sending"}>
            <label>
              Name
              <input name="name" autoComplete="name" placeholder="Your name" required />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                placeholder="Tell me about your project or opportunity"
                required
                rows={4}
              />
            </label>
            <button className="btn primary">
              <Send size={16} />
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
          </fieldset>
          <div role="status">
            {status === "invalid" && <p>Please complete all three fields.</p>}
            {status === "success" && <p>Message sent. Thank you for getting in touch!</p>}
            {status === "fallback" && (
              <p>
                Delivery couldn’t be confirmed.{" "}
                <a className="text-cyan-300 underline" href={draft}>
                  Open a draft in your email app
                </a>
              </p>
            )}
          </div>
        </form>
      </div>
    </Section>
  );
}
