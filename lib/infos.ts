export const WHATSAPP = "221777731818";
export const APP_STORE = "https://apps.apple.com/sn/app/booster-dakar/id6775521133";
export const ANCIEN_SITE = "https://booster-dakar.com";
export const RESEAUX = [
  { nom: "Instagram", url: "https://www.instagram.com/booster.dakar/" },
  { nom: "TikTok", url: "https://www.tiktok.com/@booster.dakar" },
  { nom: "Snapchat", url: "https://snapchat.com/t/Gfz72fzO" },
];
export const lienWhatsApp = (message: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
