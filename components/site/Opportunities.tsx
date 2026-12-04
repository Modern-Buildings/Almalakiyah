"use client";
import { useLanguage } from "@/context/LanguageContext";
import { SITE, waLink } from "@/lib/site";
import { Arrow, WhatsApp } from "./Icons";

export default function Opportunities() {
  const { t } = useLanguage();
  const o = t.opportunities;
  return (
    <section className="section opp" id="opportunities">
      <div className="wrap">
        <span className="eyebrow reveal">{o.eyebrow}</span>
        <h2 className="h2 reveal" style={{ ["--d" as string]: 1 }}>{o.title}</h2>
        <p className="lead reveal" style={{ ["--d" as string]: 2 }}>{o.desc}</p>
        <div className="opp-grid">
          <ol className="gates">
            {o.gates.map((g, i) => (
              <li key={g.t} className="gate reveal" style={{ ["--d" as string]: i }}>
                <span className="gate-i"><b className="mk-lat">{i + 1}</b></span>
                <h3>{g.t}</h3>
                <p>{g.d}</p>
              </li>
            ))}
          </ol>
          <aside className="opp-card reveal" style={{ ["--d" as string]: 2 }}>
            <h3>{o.catsTitle}</h3>
            <ul className="chips">{o.cats.map((c) => (<li key={c} className="chip">{c}</li>))}</ul>
            <p className="opp-note">{o.note}</p>
            <div className="opp-cta">
              <a className="btn btn-primary" href={waLink(t.whatsappMsg)} target="_blank" rel="noopener noreferrer">
                <WhatsApp width={20} height={20} />{o.ctaPrimary}
              </a>
              <a className="btn btn-ghost" href={SITE.instagram} target="_blank" rel="noopener noreferrer">{o.ctaSecondary}<Arrow /></a>
            </div>
            <p className="opp-disc">{o.disclaimer}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
