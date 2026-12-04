"use client";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

const IDS = ["services", "opportunities", "process", "about", "instagram", "contact"] as const;

export default function Header() {
  const { t, toggleLanguage } = useLanguage();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const labels: Record<(typeof IDS)[number], string> = {
    services: t.nav.services, opportunities: t.nav.opportunities, process: t.nav.process,
    about: t.nav.about, instagram: t.nav.follow, contact: t.nav.contact,
  };
  const useDark = solid || open;

  return (
    <>
      <header className={`hdr ${solid ? "solid" : ""} ${open ? "menu-open" : ""}`}>
        <div className="wrap hdr-in">
          <a href="#top" className="hdr-logo" aria-label={t.brand} onClick={() => setOpen(false)}>
            <img src={useDark ? "/assets/img/logo-maroon.svg" : "/assets/img/logo-white.svg"} alt={t.brand} height={34} width={125} />
          </a>
          <nav className="nav" aria-label="Main">
            {IDS.map((id) => (<a key={id} href={`#${id}`}>{labels[id]}</a>))}
          </nav>
          <div className="hdr-end">
            <button className="lang" onClick={toggleLanguage} type="button">{t.nav.lang}</button>
            <button className="burger" type="button" aria-label={t.nav.menu} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>
      <div className={`drawer ${open ? "open" : ""}`} aria-hidden={!open}>
        {IDS.map((id) => (<a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{labels[id]}</a>))}
      </div>
    </>
  );
}
