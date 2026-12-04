"use client";
import { useLanguage } from "@/context/LanguageContext";
import { SITE } from "@/lib/site";
import type { IgFeed } from "@/lib/instagram";
import { Arrow, Instagram } from "./Icons";

export default function InstagramSection({ feed }: { feed: IgFeed }) {
  const { t } = useLanguage();
  const ig = t.instagram;
  return (
    <section className="section ig" id="instagram">
      <div className="wrap">
        <span className="eyebrow reveal">{ig.eyebrow}</span>
        <h2 className="h2 reveal" style={{ ["--d" as string]: 1 }}>{ig.title}</h2>
        <p className="lead reveal" style={{ ["--d" as string]: 2 }}>{ig.desc}</p>

        <div className="ig-card reveal">
          <div className="ig-head">
            <div className="ig-id">
              <span className="ig-av"><img src="/assets/img/emblem-light.svg" alt="" width={36} height={36} /></span>
              <div>
                <b>{t.brand}</b>
                <span className="mk-lat">@{ig.handle}</span>
              </div>
            </div>
            <a className="btn btn-solid" href={SITE.instagram} target="_blank" rel="noopener noreferrer">
              <Instagram width={20} height={20} />{ig.follow}
            </a>
          </div>

          <div className="ig-grid">
            {feed.posts.map((p) => (
              <a key={p.id} className="ig-post" href={p.permalink} target="_blank" rel="noopener noreferrer" aria-label={p.caption || ig.viewPost}>
                <img src={p.image} alt={p.caption || ""} loading="lazy" decoding="async" width={320} height={400} />
                {p.type === "VIDEO" && <em className="ig-badge" style={{ fontStyle: "normal" }}>▶</em>}
                {p.type === "CAROUSEL_ALBUM" && <em className="ig-badge" style={{ fontStyle: "normal" }}>❐</em>}
                <span><Instagram width={16} height={16} />{ig.viewPost}</span>
              </a>
            ))}
          </div>

          <div className="ig-foot">
            <span>{feed.live ? "" : ig.fallbackNote}</span>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>{ig.seeAll}<Arrow /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
