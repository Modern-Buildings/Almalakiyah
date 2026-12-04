"use client";
import { useLanguage } from "@/context/LanguageContext";
import { SITE, waLink } from "@/lib/site";
import { Facebook, Instagram, Mail, Phone, Pin, Snapchat, WhatsApp, XIcon } from "./Icons";

export default function Footer() {
  const { t } = useLanguage();
  const f = t.footer;
  const links: [string, string][] = [
    ["#services", t.nav.services], ["#opportunities", t.nav.opportunities], ["#process", t.nav.process],
    ["#about", t.nav.about], ["#instagram", t.nav.follow],
  ];
  return (
    <footer className="ftr" id="contact">
      <div className="wrap">
        <div className="ftr-cta reveal">
          <h2>{f.ctaTitle}</h2>
          <p>{f.ctaSubtitle}</p>
          <div className="ftr-actions">
            <a className="btn btn-primary" href={waLink(t.whatsappMsg)} target="_blank" rel="noopener noreferrer"><WhatsApp width={20} height={20} />{f.whatsapp}</a>
            <a className="btn btn-ghost" href={`tel:${SITE.tel}`}><Phone width={20} height={20} /><span className="mk-lat">{SITE.phoneDisplay}</span></a>
          </div>
        </div>

        <div className="ftr-grid">
          <div>
            <img className="ftr-logo" src="/assets/img/logo-white.svg" alt={t.brand} height={46} width={166} />
            <p className="ftr-about">{t.hero.desc}</p>
          </div>
          <div>
            <h4>{f.quickLinks}</h4>
            <nav className="ftr-links" aria-label="Footer">
              {links.map(([href, label]) => (<a key={href} href={href}>{label}</a>))}
            </nav>
          </div>
          <div>
            <h4>{t.nav.contact}</h4>
            <div className="ftr-info">
              <a href={`mailto:${SITE.email}`}><Mail /><span className="mk-lat">{SITE.email}</span></a>
              <a href={`tel:${SITE.tel}`}><Phone /><span className="mk-lat">{SITE.phoneDisplay}</span></a>
              <div><Pin /><span>{f.address}</span></div>
            </div>
            <div className="socials">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram /></a>
              <a href={SITE.x} target="_blank" rel="noopener noreferrer" aria-label="X"><XIcon /></a>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook /></a>
              <a href={SITE.snapchat} target="_blank" rel="noopener noreferrer" aria-label="Snapchat"><Snapchat /></a>
            </div>
          </div>
        </div>
        <p className="copy">© {new Date().getFullYear()} {t.brand} · {f.cr} · {f.rights}</p>
      </div>
    </footer>
  );
}
