import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { LanguageProvider } from "@/context/LanguageContext";
import "./css/style.css";
import "./css/site.css";

// Tajawal (SIL OFL) — self-hosted, subsetted WOFF, no external font requests.
const tajawal = localFont({
  src: [
    { path: "./fonts/Tajawal-Regular.woff", weight: "400", style: "normal" },
    { path: "./fonts/Tajawal-Medium.woff", weight: "500", style: "normal" },
    { path: "./fonts/Tajawal-Bold.woff", weight: "700", style: "normal" },
    { path: "./fonts/Tajawal-ExtraBold.woff", weight: "800", style: "normal" },
  ],
  variable: "--font-tajawal",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
});

export const metadata: Metadata = {
  title: "الملكية للاستثمار | Almalakiyah Investment",
  description: "وساطة وتطوير وتثمين واستشارات وإدارة عقارات في صلالة وسلطنة عُمان.",
};

export const viewport: Viewport = {
  themeColor: "#761113",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={tajawal.variable} suppressHydrationWarning>
      <body className="mk">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
