"use client";

import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

interface FooterTranslations {
  ctaTitle: string;
  ctaSubtitle: string;
  btnContact: string;
  quickLinks: string;
  contactUs: string;
  address: string;
}

const FALLBACK_FOOTER: Record<"ar" | "en", FooterTranslations> = {
  ar: {
    ctaTitle: "ابدأ رحلتك الاستثمارية معنا",
    ctaSubtitle: "نحن هنا لمساعدتك في اقتناص الفرص العقارية الواعدة وبناء قيمة مستدامة.",
    btnContact: "تواصل معنا",
    quickLinks: "روابط سريعة",
    contactUs: "تواصل معنا",
    address: "سلطنة عُمان - صلالة",
  },
  en: {
    ctaTitle: "Start Your Investment Journey With Us",
    ctaSubtitle: "We help you capture promising real estate opportunities and build lasting value.",
    btnContact: "Get in Touch",
    quickLinks: "Quick Links",
    contactUs: "Contact Us",
    address: "Sultanate of Oman - Salalah",
  },
};

export default function Footer() {
  const { t, language } = useLanguage();
  const isAr = language === "ar";
  const langKey = isAr ? "ar" : "en";

  const typedT = t as {
    footer?: Partial<FooterTranslations>;
    hero?: { title?: string; desc?: string };
    nav?: { whoWeAre?: string; services?: string };
    strategy?: { title?: string };
    partnerships?: { title?: string };
  };

  const fallback = FALLBACK_FOOTER[langKey];

  const footerContent: FooterTranslations = {
    ctaTitle: typedT?.footer?.ctaTitle || fallback.ctaTitle,
    ctaSubtitle: typedT?.footer?.ctaSubtitle || fallback.ctaSubtitle,
    btnContact: typedT?.footer?.btnContact || fallback.btnContact,
    quickLinks: typedT?.footer?.quickLinks || fallback.quickLinks,
    contactUs: typedT?.footer?.contactUs || fallback.contactUs,
    address: typedT?.footer?.address || fallback.address,
  };

  const brandName =
    typedT?.hero?.title ||
    (isAr ? "الملكية العقارية" : "Almalakiyah Real Estate");

  const brandDesc =
    typedT?.hero?.desc ||
    (isAr
      ? "نطوّر وجهات ومشاريع عقارية مستدامة برؤية استثمارية عصرية."
      : "Developing sustainable real estate destinations with a modern investment vision.");

  const whoWeAreLabel =
    typedT?.nav?.whoWeAre || (isAr ? "من نحن" : "Who We Are");
  const strategyLabel =
    typedT?.strategy?.title || (isAr ? "استراتيجيتنا" : "Our Strategy");
  const servicesLabel =
    typedT?.nav?.services || (isAr ? "خدماتنا" : "Services");
  const partnershipsLabel =
    typedT?.partnerships?.title ||
    (isAr ? "شراكاتنا الاستراتيجية" : "Strategic Partnerships");

  return (
    <footer
      id="contact"
      dir={isAr ? "rtl" : "ltr"}
      className={`w-full bg-[#1A1A1A] relative text-white pt-24 pb-12 px-6 overflow-hidden ${
        isAr ? "font-ar" : "font-en"
      }`}
    >
      {/* Soft Pattern */}
      <img
        src="/assets/pattern/1.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.02] md:opacity-[0.04] pointer-events-none mix-blend-screen"
      />
      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Strong CTA */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            {footerContent.ctaTitle}
          </h2>
          <p className="text-xl md:text-2xl text-white/70 mb-10">
            {footerContent.ctaSubtitle}
          </p>
          <Link
            href="/links"
            className="inline-block px-10 py-5 bg-[#770705] text-white font-bold text-lg rounded-full hover:bg-white hover:text-[#770705] transition-colors duration-300 shadow-lg shadow-[#770705]/20"
          >
            {footerContent.btnContact}
          </Link>
        </div>

        {/* Footer Info */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/10 pt-12 ${
            isAr ? "text-right" : "text-left"
          }`}
        >
          <div className="flex flex-col gap-6">
            <img
              src="/assets/img/BW.png"
              alt="Al-Malakiyah"
              className="h-12 w-auto object-contain self-start filter brightness-0 invert"
            />
            <p className="text-white/50 max-w-xs leading-relaxed">{brandDesc}</p>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-lg font-bold text-white mb-4">
              {footerContent.quickLinks}
            </h4>
            <a
              href="#who-we-are"
              className="text-white/70 hover:text-white transition-colors"
            >
              {whoWeAreLabel}
            </a>
            <a
              href="#strategy"
              className="text-white/70 hover:text-white transition-colors"
            >
              {strategyLabel}
            </a>
            <a
              href="#sectors"
              className="text-white/70 hover:text-white transition-colors"
            >
              {servicesLabel}
            </a>
            <a
              href="#partnerships"
              className="text-white/70 hover:text-white transition-colors"
            >
              {partnershipsLabel}
            </a>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-lg font-bold text-white mb-4">
              {footerContent.contactUs}
            </h4>

            <a
              href="mailto:info@almalakiyah.com"
              className="flex items-center gap-3 text-white/70 hover:text-white transition-colors group"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-70 group-hover:opacity-100 transition-opacity"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span dir="ltr">info@almalakiyah.com</span>
            </a>

            <div className="flex items-start gap-3 text-white/70">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-70 shrink-0 mt-1"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{footerContent.address}</span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-4">
              <a
                href="https://x.com/almalakiyah_inv"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-black flex items-center justify-center transition-colors hover:scale-110 group"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                  width="16"
                  height="16"
                  fill="currentColor"
                  className="text-white/70 group-hover:text-white"
                >
                  <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.6 318.1 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/almalakiyah.inv/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#1877F2] flex items-center justify-center transition-colors hover:scale-110 group"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white/70 group-hover:text-white"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/almalakiyah_inv"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#E1306C] flex items-center justify-center transition-colors hover:scale-110 group"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white/70 group-hover:text-white"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.snapchat.com/@almalakiyah_inv"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Snapchat"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#FFFC00] flex items-center justify-center transition-colors hover:scale-110 group"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                  width="18"
                  height="18"
                  fill="currentColor"
                  className="text-white/70 group-hover:text-black"
                >
                  <path d="M496.926,366.6c-3.373-9.176-9.8-14.086-17.112-18.153-1.376-.806-2.641-1.451-3.72-1.947-2.182-1.128-4.414-2.22-6.634-3.373-22.8-12.09-40.609-27.341-52.959-45.42a102.889,102.889,0,0,1-9.089-16.12c-1.054-3.013-1-4.724-.248-6.287a10.221,10.221,0,0,1,2.914-3.038c3.918-2.591,7.96-5.22,10.7-6.993,4.885-3.162,8.754-5.667,11.246-7.44,9.362-6.547,15.909-13.5,20-21.278a42.371,42.371,0,0,0,2.1-35.191c-6.2-16.318-21.613-26.449-40.287-26.449a55.543,55.543,0,0,0-11.718,1.24c-1.029.224-2.059.459-3.063.72.174-11.16-.074-22.94-1.066-34.534-3.522-40.758-17.794-62.123-32.674-79.16A130.167,130.167,0,0,0,332.1,36.443C309.515,23.547,283.91,17,256,17S202.6,23.547,180,36.443a129.735,129.735,0,0,0-33.281,26.783c-14.88,17.038-29.152,38.44-32.673,79.161-.992,11.594-1.24,23.435-1.079,34.533-1-.26-2.021-.5-3.051-.719a55.461,55.461,0,0,0-11.717-1.24c-18.687,0-34.125,10.131-40.3,26.449a42.423,42.423,0,0,0,2.046,35.228c4.105,7.774,10.652,14.731,20.014,21.278,2.48,1.736,6.361,4.24,11.246,7.44,2.641,1.711,6.5,4.216,10.28,6.72a11.054,11.054,0,0,1,3.3,3.311c.794,1.624.818,3.373-.36,6.6a102.02,102.02,0,0,1-8.94,15.785c-12.077,17.669-29.363,32.648-51.434,44.639C32.355,348.608,20.2,352.75,15.069,366.7c-3.868,10.528-1.339,22.506,8.494,32.6a49.137,49.137,0,0,0,12.4,9.387,134.337,134.337,0,0,0,30.342,12.139,20.024,20.024,0,0,1,6.126,2.741c3.583,3.137,3.075,7.861,7.849,14.78a34.468,34.468,0,0,0,8.977,9.127c10.019,6.919,21.278,7.353,33.207,7.811,10.776.41,22.989.881,36.939,5.481,5.778,1.91,11.78,5.605,18.736,9.92C194.842,480.951,217.707,495,255.973,495s61.292-14.123,78.118-24.428c6.907-4.24,12.872-7.9,18.489-9.758,13.949-4.613,26.163-5.072,36.939-5.481,11.928-.459,23.187-.893,33.206-7.812a34.584,34.584,0,0,0,10.218-11.16c3.434-5.84,3.348-9.919,6.572-12.771a18.971,18.971,0,0,1,5.753-2.629A134.893,134.893,0,0,0,476.02,408.71a48.344,48.344,0,0,0,13.019-10.193l.124-.149C498.389,388.5,500.708,376.867,496.926,366.6Zm-34.013,18.277c-20.745,11.458-34.533,10.23-45.259,17.137-9.114,5.865-3.72,18.513-10.342,23.076-8.134,5.617-32.177-.4-63.239,9.858-25.618,8.469-41.961,32.822-88.038,32.822s-62.036-24.3-88.076-32.884c-31-10.255-55.092-4.241-63.239-9.858-6.609-4.563-1.24-17.211-10.341-23.076-10.739-6.907-24.527-5.679-45.26-17.075-13.206-7.291-5.716-11.8-1.314-13.937,75.143-36.381,87.133-92.552,87.666-96.719.645-5.046,1.364-9.014-4.191-14.148-5.369-4.96-29.189-19.7-35.8-24.316-10.937-7.638-15.748-15.264-12.2-24.638,2.48-6.485,8.531-8.928,14.879-8.928a27.643,27.643,0,0,1,5.965.67c12,2.6,23.659,8.617,30.392,10.242a10.749,10.749,0,0,0,2.48.335c3.6,0,4.86-1.811,4.612-5.927-.768-13.132-2.628-38.725-.558-62.644,2.84-32.909,13.442-49.215,26.04-63.636,6.051-6.932,34.484-36.976,88.857-36.976s82.88,29.92,88.931,36.827c12.611,14.421,23.225,30.727,26.04,63.636,2.071,23.919.285,49.525-.558,62.644-.285,4.327,1.017,5.927,4.613,5.927a10.648,10.648,0,0,0,2.48-.335c6.745-1.624,18.4-7.638,30.4-10.242a27.641,27.641,0,0,1,5.964-.67c6.386,0,12.4,2.48,14.88,8.928,3.546,9.374-1.24,17-12.189,24.639-6.609,4.612-30.429,19.343-35.8,24.315-5.568,5.134-4.836,9.1-4.191,14.149.533,4.228,12.511,60.4,87.666,96.718C468.629,373.011,476.119,377.524,462.913,384.877Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="w-full text-center text-white/40 text-sm mt-16">
          &copy; {new Date().getFullYear()} {brandName} All Rights Reserved
        </div>
      </div>
    </footer>
  );
}