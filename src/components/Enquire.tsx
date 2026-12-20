"use client";

import { useState, type FormEvent } from "react";
import { site, works, papers } from "@/content/site";
import { useRoom } from "./Room";
import { Reveal } from "./Reveal";

const options = [...works.map((w) => w.title), "Works on paper", "A private commission", "Something else"];

export function Enquire() {
  const { interest, setInterest } = useRoom();
  const [sent, setSent] = useState(false);
  const value = options.includes(interest) ? interest : papers.some((p) => p.title === interest) ? "Works on paper" : interest;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = `Enquiry — ${d.get("interest") || "Studio"}`;
    const body = `${d.get("message")}\n\n${d.get("name")}\n${d.get("email")}\nShipping to: ${d.get("ship") || "—"}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section className="section" id="enquire">
      <div className="wrap enquire">
        <div className="enquire-head">
          <Reveal>
            <span className="kicker">Acquisitions &amp; commissions</span>
          </Reveal>
          <h2 className="h2">
            <Reveal kind="mask">Bring a</Reveal>
            <Reveal kind="mask" delay={120}>
              <em>work home</em>
            </Reveal>
          </h2>
          <Reveal as="p" className="lede" delay={200}>
            For available works, private commissions and studio visits, write to the studio. Every enquiry is answered personally.
          </Reveal>
        </div>

        {site.email ? (
          <Reveal delay={150}>
          <form className="form" onSubmit={submit}>
            <div className="field">
              <label htmlFor="f-name">Your name</label>
              <input id="f-name" name="name" required autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="f-email">Email</label>
              <input id="f-email" name="email" type="email" required autoComplete="email" />
            </div>
            <div className="field">
              <label htmlFor="f-int">I’m interested in</label>
              <select id="f-int" name="interest" value={value} onChange={(e) => setInterest(e.target.value)}>
                <option value="">Choose…</option>
                {options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-ship">Shipping to</label>
              <input id="f-ship" name="ship" autoComplete="country-name" />
            </div>
            <div className="field">
              <label htmlFor="f-msg">Your message</label>
              <textarea id="f-msg" name="message" rows={3} required />
            </div>
            <button className="btn solid" type="submit">
              {sent ? "Opening your mail app…" : "Send enquiry"} <span className="arrow">→</span>
            </button>
          </form>
          </Reveal>
        ) : (
          <Reveal className="ig-card" delay={150}>
            <span className="kicker plain">{interest ? `Enquiring about · ${interest}` : "Write to the studio"}</span>
            <p className="serif">Send a direct message on Instagram — name the work, or describe the portrait you have in mind.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
              <a className="btn solid" href={site.instagram.dm} target="_blank" rel="noopener noreferrer">
                Message the studio <span className="arrow">↗</span>
              </a>
              <a className="btn" href={site.instagram.href} target="_blank" rel="noopener noreferrer">
                {site.instagram.handle}
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
