"use client";
import { useLanguage } from "@/context/LanguageContext";

export default function Process() {
  const { t } = useLanguage();
  return (
    <section className="section process" id="process">
      <div className="wrap">
        <span className="eyebrow reveal">{t.process.eyebrow}</span>
        <h2 className="h2 reveal" style={{ ["--d" as string]: 1 }}>{t.process.title}</h2>
        <ol className="steps">
          {t.process.steps.map((s, i) => (
            <li key={s} className="step reveal" style={{ ["--i" as string]: i, ["--d" as string]: i }}>
              <span className="step-n"><b className="mk-lat">{i + 1}</b></span>
              <h3>{s}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
