import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
const base = path.resolve("out");
const types = {
  ".css": "text/css",
  ".js": "application/javascript",
  ".html": "text/html; charset=utf-8",
  ".xml": "application/xml",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".webp": "image/webp",
  ".txt": "text/plain;charset=utf-8",
};
export const server = http.createServer((req, res) => {
  let name;
  try {
    name = path.resolve(
      base,
      "." + decodeURIComponent(new URL(req.url, "http://localhost").pathname),
    );
  } catch {
    res.writeHead(400);
    return res.end();
  }
  if (!name.startsWith(base + path.sep) && name !== base) {
    res.writeHead(403);
    return res.end();
  }
  if (fs.statSync(name, { throwIfNoEntry: false })?.isDirectory())
    name = path.join(name, "index.html");
  if (!fs.statSync(name, { throwIfNoEntry: false })?.isFile()) {
    name = path.join(base, "404.html");
    res.statusCode = 404;
  }
  res.setHeader(
    "Content-Type",
    types[path.extname(name)] || "application/octet-stream",
  );
  fs.createReadStream(name)
    .on("error", () => res.end())
    .pipe(res);
});
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT || 3000);
  server.listen(port, "127.0.0.1", () =>
    console.log("Preview at http://localhost:" + port),
  );
}
