import {
  copyFileSync,
  mkdirSync,
  existsSync,
  unlinkSync,
  readdirSync,
} from "node:fs";
import path from "node:path";
const enabled =
  process.env.PREVIEW_MEDIA === "true" ||
  process.env.CONSENT_CONFIRMED === "true";
if (enabled) mkdirSync("public/stories", { recursive: true });
for (const file of readdirSync("content/photos")) {
  if (!/^\d+(?:-before|-after)?\.webp$/.test(file)) continue;
  const target = path.join("public/stories", file);
  if (enabled) copyFileSync(path.join("content/photos", file), target);
  else if (existsSync(target)) unlinkSync(target);
}
