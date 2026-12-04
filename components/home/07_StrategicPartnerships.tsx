"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useLanguage } from "@/context/LanguageContext";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface PartnershipsTranslations {
  title: string;
  desc: string;
  badges: string[];
}

const FALLBACK_PARTNERSHIPS: Record<"ar" | "en", PartnershipsTranslations> = {
  ar: {
    title: "شراكاتنا الاستراتيجية",
    desc: "نعتز بشراكاتنا مع نخبة من المؤسسات والجهات الاستثمارية والتطويرية لتقديم مشاريع عقارية رائدة ومستدامة.",
    badges: [
      "شركاء التطوير",
      "المؤسسات المالية",
      "الجهات الحكومية",
      "الاستشارات الهندسية",
    ],
  },
  en: {
    title: "Strategic Partnerships",
    desc: "We take pride in partnering with leading institutions, investors, and developers to deliver pioneering, sustainable real estate projects.",
    badges: [
      "Development Partners",
      "Financial Institutions",
      "Government Entities",
      "Engineering Consultants",
    ],
  },
};

export default function StrategicPartnerships() {
  const containerRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const { t, language } = useLanguage();
  const isAr = language === "ar";
  const langKey = isAr ? "ar" : "en";

  const typedT = t as { partnerships?: Partial<PartnershipsTranslations> };
  const fallback = FALLBACK_PARTNERSHIPS[langKey];

  const partnershipsContent: PartnershipsTranslations = {
    title: typedT?.partnerships?.title || fallback.title,
    desc: typedT?.partnerships?.desc || fallback.desc,
    badges: Array.isArray(typedT?.partnerships?.badges)
      ? typedT.partnerships.badges
      : fallback.badges,
  };

  useEffect(() => {
    if (!containerRef.current || !badgesRef.current) return;

    const ctx = gsap.context(() => {
      if (!badgesRef.current) return;
      gsap.fromTo(
        badgesRef.current.children,
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [language]);

  return (
    <section
      id="partnerships"
      dir={isAr ? "rtl" : "ltr"}
      ref={containerRef}
      className={`py-24 w-full bg-[#F7F5F2] relative overflow-hidden ${
        isAr ? "font-ar" : "font-en"
      }`}
    >
      {/* Side Decorations */}
      <img
        src="/assets/pattern/2.png"
        alt=""
        aria-hidden="true"
        className="absolute top-1/4 -left-20 w-64 lg:w-96 opacity-15 pointer-events-none rotate-90"
      />
      <img
        src="/assets/pattern/2.png"
        alt=""
        aria-hidden="true"
        className="absolute bottom-1/4 -right-20 w-64 lg:w-96 opacity-15 pointer-events-none -rotate-90"
      />

      <div className="max-w-[1400px] mx-auto px-6 text-center relative z-10">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#761113] mb-6">
            {partnershipsContent.title}
          </h2>
          <p className="text-xl text-[#2B2B2B]/70 max-w-2xl mx-auto">
            {partnershipsContent.desc}
          </p>
        </div>

        <div
          ref={badgesRef}
          className="flex flex-wrap justify-center gap-8 md:gap-16 mt-12"
        >
          {partnershipsContent.badges.map((badge, idx) => (
            <div
              key={`${badge}-${idx}`}
              className="flex flex-col items-center justify-center w-40 h-40 md:w-48 md:h-48 rounded-full bg-white shadow-lg shadow-[#770705]/5 border border-[#2B2B2B]/5 hover:border-[#770705]/30 hover:-translate-y-2 transition-all duration-300 px-4"
            >
              <div className="w-16 h-16 mb-4 rounded-full bg-[#E7D0BC]/50 flex items-center justify-center">
                <span className="text-2xl text-[#770705]">🤝</span>
              </div>
              <span className="font-bold text-[#2B2B2B] text-base md:text-lg leading-snug">
                {badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}