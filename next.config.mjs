import path from "node:path";
export default {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  poweredByHeader: false,
  webpack(config) {
    config.resolve.alias["site-fonts"] = path.resolve(
      process.env.OFFLINE_FONTS === "true"
        ? "app/offline-fonts.ts"
        : "app/fonts.ts",
    );
    return config;
  },
};
import "./scripts/media.mjs";
