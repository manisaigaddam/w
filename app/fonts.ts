import { Castoro, Inter, Schibsted_Grotesk } from "next/font/google";
export const heading = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--heading",
  display: "swap",
});
export const accent = Castoro({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--accent",
  display: "swap",
});
export const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--body",
  display: "swap",
});
