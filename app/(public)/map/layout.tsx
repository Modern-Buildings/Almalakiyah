import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "الخريطة التفاعلية | الملكية العقارية",
  description: "استعرض مشاريعنا وأراضينا عبر الخريطة التفاعلية",
};

export default function MapLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
