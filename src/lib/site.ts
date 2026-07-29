import imgHol from "@/assets/image.png.asset.json";
import imgLift from "@/assets/image-2.png.asset.json";
import imgUsa from "@/assets/image-3.png.asset.json";
import imgLift2 from "@/assets/image-4.png.asset.json";
import imgTrepte from "@/assets/image-5.png.asset.json";
import imgCuratenie from "@/assets/image-6.png.asset.json";
import imgScara from "@/assets/image-7.png.asset.json";
import imgIntrare from "@/assets/image-8.png.asset.json";

export const PHONE = "0761271255";
export const PHONE_HREF = "tel:+40761271255";
export const FORMSPREE = "https://formspree.io/f/xbdnqaao";

export const images = {
  hol: imgHol.url,
  lift: imgLift.url,
  usa: imgUsa.url,
  lift2: imgLift2.url,
  trepte: imgTrepte.url,
  curatenie: imgCuratenie.url,
  scara: imgScara.url,
  intrare: imgIntrare.url,
};

export const nav = [
  { to: "/", label: "Acasă" },
  { to: "/despre-noi", label: "Despre Noi" },
  { to: "/servicii", label: "Servicii" },
  { to: "/contact", label: "Contact" },
] as const;
