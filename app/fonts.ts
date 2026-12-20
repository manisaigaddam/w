import { DM_Sans, Playfair_Display } from "next/font/google";
export const heading = Playfair_Display({
  subsets: ["latin"],
  weight: "700",
  variable: "--heading",
  display: "swap",
});
export const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--body",
  display: "swap",
});
