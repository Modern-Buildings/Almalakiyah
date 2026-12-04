"use client";
import { useLanguage } from "@/context/LanguageContext";
import { waLink } from "@/lib/site";
import { Arrow, WhatsApp } from "./Icons";

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section className="hero" id="top">
      <div className="hero-art" aria-hidden="true">
        <i style={{ ["--i" as string]: 0 }} /><i style={{ ["--i" as string]: 1 }} />
        <i style={{ ["--i" as string]: 2 }} /><i style={{ ["--i" as string]: 3 }} />
        <img src="/assets/img/emblem-light.svg" alt="" width={200} height={200} />
      </div>
      <div className="wrap hero-body">
        <span className="eyebrow">{t.hero.eyebrow}</span>
        <h1><span>{t.hero.line1}</span><span>{t.hero.line2}</span></h1>
        <p>{t.hero.desc}</p>
        <div className="hero-cta">
          <a className="btn btn-primary" href={waLink(t.whatsappMsg)} target="_blank" rel="noopener noreferrer">
            <WhatsApp width={20} height={20} />{t.hero.ctaPrimary}
          </a>
          <a className="btn btn-ghost" href="#services">{t.hero.ctaSecondary}<Arrow /></a>
        </div>
      </div>
      <div className="hero-facts">
        <ul className="wrap">
          {t.hero.facts.map((f) => (<li key={f.l}><b>{f.n}</b><span>{f.l}</span></li>))}
        </ul>
      </div>
    </section>
  );
}
