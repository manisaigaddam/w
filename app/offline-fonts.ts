import local from "next/font/local";
export const heading = local({
  src: "../node_modules/@fontsource-variable/lora/files/lora-latin-wght-normal.woff2",
  weight: "400 700",
  variable: "--heading",
});
export const body = local({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--body",
});
