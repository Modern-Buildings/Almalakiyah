"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function HeroSection() {
  const { t, language } = useLanguage();
  const isAr = language === "ar";

  const heroData = (t?.hero ?? {}) as Record<string, string>;
  const navData = (t?.nav ?? {}) as Record<string, string>;

  const title =
    heroData.title ||
    (isAr
      ? "الملكية العقارية للاستثمار والتطوير"
      : "Almalakiyah Real Estate Investment & Development");

  const subtitle =
    heroData.subtitle ||
    (isAr
      ? "نصنع فرص استثمارية مستدامة برؤية عصرية"
      : "Crafting sustainable investment opportunities with a modern vision");

  const primaryBtnText =
    heroData.btnExplore ||
    navData.projects ||
    navData.about ||
    (isAr ? "من نحن" : "Who We Are");

  const secondaryBtnText =
    heroData.map || (isAr ? "الخريطة التفاعلية" : "Interactive Map");

  return (
    <section
      className={`relative h-screen w-full flex items-center justify-center overflow-hidden ${
        isAr ? "font-ar" : "font-en"
      }`}
    >
      {/* خلفية ثابتة خفيفة السعة */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/img/real-estate.png"
          alt="Almalakiyah Hero Background"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* طبقة تظليل جمالية فوق الصورة */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#090D16]" />
      </div>

      {/* المحتوى الرئيسي */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 mt-20">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
          {title}
        </h1>
        <p className="text-lg md:text-2xl text-gray-200 mb-8 font-light">
          {subtitle}
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/#who-we-are"
            className="px-8 py-3 bg-[#C9A050] text-black font-bold rounded-lg hover:bg-[#b08b42] transition-colors duration-300"
          >
            {primaryBtnText}
          </Link>
          <Link
            href="/#map"
            className="px-8 py-3 bg-white/10 backdrop-blur-md text-white font-bold rounded-lg border border-white/20 hover:bg-white/20 transition-colors duration-300"
          >
            {secondaryBtnText}
          </Link>
        </div>
      </div>
    </section>
  );
}