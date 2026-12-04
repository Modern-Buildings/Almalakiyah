"use client";
import { useLanguage } from "@/context/LanguageContext";
import { waLink } from "@/lib/site";
import { Arrow } from "./Icons";

export default function Services() {
  const { t, language } = useLanguage();
  const isAr = language === "ar";
  return (
    <section className="section services" id="services">
      <div className="wrap">
        <span className="eyebrow reveal">{t.services.eyebrow}</span>
        <h2 className="h2 reveal" style={{ ["--d" as string]: 1 }}>{t.services.title}</h2>
        <p className="lead reveal" style={{ ["--d" as string]: 2 }}>{t.services.desc}</p>
        <ul className="svc-list">
          {t.services.items.map((s, i) => {
            const name = isAr ? s.ar : s.en;
            return (
              <li key={s.key} className="reveal" style={{ ["--d" as string]: i }}>
                <a className="svc" href={waLink(t.whatsappService + name)} target="_blank" rel="noopener noreferrer">
                  <span className="svc-n"><b className="mk-lat">0{i + 1}</b></span>
                  <span className="svc-t">
                    <h3>{name}</h3>
                    <small>{isAr ? s.en : s.ar}</small>
                  </span>
                  <p className="svc-d">{s.desc}</p>
                  <span className="svc-go"><span>{t.services.ask}</span><Arrow /></span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
