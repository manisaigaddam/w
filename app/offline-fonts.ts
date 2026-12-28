import local from "next/font/local";
export const heading = local({
  src: "../node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2",
  weight: "400 700",
  variable: "--heading",
});
export const accent = local({
  src: [
    {
      path: "../node_modules/@fontsource/castoro/files/castoro-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/castoro/files/castoro-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--accent",
});
export const body = local({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--body",
});
