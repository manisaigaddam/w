import { DM_Sans, Lora } from "next/font/google";
export const heading = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--heading",
  display: "swap",
});
export const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--body",
  display: "swap",
});
