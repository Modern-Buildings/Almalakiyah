"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useLanguage } from "@/context/LanguageContext";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface VisionMissionTranslations {
  visionTitle: string;
  visionDesc: string;
  valuesTitle: string;
  values: string[];
}

const FALLBACK_VISION_MISSION: Record<"ar" | "en", VisionMissionTranslations> = {
  ar: {
    visionTitle: "رؤيتنا",
    visionDesc:
      "أن نكون الخيار الأول في التطوير العقاري النوعي وبناء وجهات عمرانية ملهمة ترتقي بجودة الحياة وتحقق عوائد مستدامة.",
    valuesTitle: "قيمنا",
    values: ["الجودة والابتكار", "الموثوقية", "الاستدامة", "التميز المعماري"],
  },
  en: {
    visionTitle: "Our Vision",
    visionDesc:
      "To be the premier choice in distinctive real estate development, creating inspiring urban destinations that elevate quality of life and deliver sustainable returns.",
    valuesTitle: "Our Values",
    values: [
      "Quality & Innovation",
      "Reliability",
      "Sustainability",
      "Architectural Excellence",
    ],
  },
};

export default function VisionMissionValues() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { t, language } = useLanguage();
  const isAr = language === "ar";
  const langKey = isAr ? "ar" : "en";

  const typedT = t as { visionMission?: Partial<VisionMissionTranslations> };
  const fallback = FALLBACK_VISION_MISSION[langKey];

  const content: VisionMissionTranslations = {
    visionTitle: typedT?.visionMission?.visionTitle || fallback.visionTitle,
    visionDesc: typedT?.visionMission?.visionDesc || fallback.visionDesc,
    valuesTitle: typedT?.visionMission?.valuesTitle || fallback.valuesTitle,
    values: Array.isArray(typedT?.visionMission?.values)
      ? typedT.visionMission.values
      : fallback.values,
  };

  useEffect(() => {
    if (!containerRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      if (!contentRef.current) return;
      gsap.fromTo(
        contentRef.current.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [language]);

  return (
    <section
      id="vision-mission"
      dir={isAr ? "rtl" : "ltr"}
      ref={containerRef}
      className={`py-24 w-full bg-white relative overflow-hidden ${
        isAr ? "font-ar" : "font-en"
      }`}
    >
      {/* Decorative Patterns */}
      <img
        src="/assets/pattern/2.png"
        alt=""
        aria-hidden="true"
        className="absolute top-0 left-0 w-48 md:w-80 lg:w-[400px] opacity-15 pointer-events-none -translate-x-1/4 -translate-y-1/4"
      />
      <img
        src="/assets/pattern/2.png"
        alt=""
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-48 md:w-80 lg:w-[400px] opacity-15 pointer-events-none translate-x-1/4 translate-y-1/4 rotate-180"
      />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div
          ref={contentRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16"
        >
          {/* Vision */}
          <div className="md:col-span-2 bg-[#F7F5F2] p-8 md:p-12 rounded-3xl border border-[#2B2B2B]/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#E7D0BC] rounded-bl-full opacity-50 transition-transform duration-500 group-hover:scale-150 origin-top-right"></div>
            <h3 className="text-3xl font-bold text-[#770705] mb-6 relative z-10">
              {content.visionTitle}
            </h3>
            <p className="text-xl text-[#2B2B2B]/80 leading-relaxed relative z-10">
              {content.visionDesc}
            </p>
          </div>

          {/* Values (Spans full width) */}
          <div className="md:col-span-2 bg-[#770705] p-8 md:p-12 rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
            <h3 className="text-3xl font-bold text-white whitespace-nowrap">
              {content.valuesTitle}
            </h3>
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-4 w-full">
              {content.values.map((val, idx) => (
                <div
                  key={`${val}-${idx}`}
                  className="px-6 py-3 rounded-full border border-white/20 bg-white/10 text-white font-medium backdrop-blur-sm hover:bg-white hover:text-[#770705] transition-colors duration-300"
                >
                  {val}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}