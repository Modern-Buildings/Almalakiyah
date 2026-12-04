import type { IgPost } from "@/lib/instagram";

/**
 * Shown only until INSTAGRAM_ACCESS_TOKEN is configured (see README → "Instagram feed").
 * Educational / brand posts only (no price listings, which go stale). Each tile links to the profile.
 */
const PROFILE = "https://www.instagram.com/almalakiyah_inv";
export const FALLBACK_POSTS: IgPost[] = [
  { id: "f1", permalink: PROFILE, image: "/assets/ig/ig1.webp", caption: "نحوّل الأفكار إلى مشاريع فعلية", type: "IMAGE" },
  { id: "f2", permalink: PROFILE, image: "/assets/ig/ig2.webp", caption: "استثمر بثقة… وتعامل مع الجهات المعتمدة", type: "IMAGE" },
  { id: "f3", permalink: PROFILE, image: "/assets/ig/ig3.webp", caption: "الشراء عن طريق سمسار غير معتمد", type: "IMAGE" },
  { id: "f4", permalink: PROFILE, image: "/assets/ig/ig4.webp", caption: "4 أخطاء يقع فيها المشتري العقاري", type: "IMAGE" },
  { id: "f5", permalink: PROFILE, image: "/assets/ig/ig5.webp", caption: "عدم التعاون مع المكاتب العقارية الرسمية", type: "IMAGE" },
  { id: "f6", permalink: PROFILE, image: "/assets/ig/ig6.webp", caption: "الخطوة 1: اختر موقعاً يتماشى مع أهدافك", type: "IMAGE" },
];
