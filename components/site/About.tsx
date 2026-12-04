"use client";
import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { t } = useLanguage();
  const a = t.about;
  return (
    <section className="section about" id="about">
      <div className="wrap">
        <div className="about-top">
          <div>
            <span className="eyebrow reveal">{a.eyebrow}</span>
            <h2 className="h2 reveal" style={{ ["--d" as string]: 1 }}>{a.title}</h2>
          </div>
          <p className="lead reveal" style={{ ["--d" as string]: 2, marginTop: 0 }}>{a.desc}</p>
        </div>
        <div className="vm">
          <article className="reveal"><h3>{a.visionTitle}</h3><p>{a.visionDesc}</p></article>
          <article className="reveal" style={{ ["--d" as string]: 1 }}><h3>{a.missionTitle}</h3><p>{a.missionDesc}</p></article>
        </div>
        <div className="values reveal">
          <h3>{a.valuesTitle}</h3>
          {a.values.map((v) => (<span key={v} className="val">{v}</span>))}
        </div>
        <div className="why reveal">
          <h3>{a.whyTitle}</h3>
          <ul>{a.why.map((w) => (<li key={w}>{w}</li>))}</ul>
        </div>
      </div>
    </section>
  );
}
