import type { Metadata } from "next";
import Header from "@/components/site/Header";
import RevealInit from "@/components/site/Reveal";
import { WhatsApp } from "@/components/site/Icons";
import { constructMetadata } from "@/utils/metadata";
import { waLink } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";

export async function generateMetadata(): Promise<Metadata> {
  return constructMetadata({
    title: "الملكية للاستثمار | Almalakiyah Investment",
    description:
      "وساطة وتطوير وتثمين واستشارات وإدارة عقارات في صلالة وسلطنة عُمان. " +
      "Brokerage, development, valuation, consulting and property management in Salalah, Oman.",
    path: "/",
    keywords: [
      "الملكية للاستثمار",
      "Almalakiyah Investment",
      "وساطة عقارية صلالة",
      "تثمين عقاري عمان",
      "أراضي للبيع في صلالة",
      "إدارة عقارات",
      "Salalah real estate",
      "Oman real estate investment",
    ],
  });
}

export default function PublicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <JsonLd />
      <Header />
      {children}
      <a className="fab" href={waLink("السلام عليكم")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
        <WhatsApp />
      </a>
      <RevealInit />
    </>
  );
}
