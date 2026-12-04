/** Single source of truth for contact details (taken from the company's website / letterhead). */
export const SITE = {
  whatsapp: "96899481717",
  phoneDisplay: "+968 9948 1717",
  tel: "+96899481717",
  email: "info@almalakiyah.com",
  instagram: "https://www.instagram.com/almalakiyah_inv",
  facebook: "https://www.facebook.com/almalakiyah.inv/",
  x: "https://x.com/almalakiyah_inv",
  snapchat: "https://www.snapchat.com/@almalakiyah_inv",
};
export const waLink = (msg: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
