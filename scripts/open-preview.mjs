import { spawn } from "node:child_process";
import { server } from "./preview.mjs";

server.listen(0, "127.0.0.1", () => {
  const url = "http://127.0.0.1:" + server.address().port + "/";
  console.log("Heal2Fit local preview", url);
  console.log("Keep this window open while reviewing. Press Ctrl+C to stop.");
  if (process.platform === "win32" && !process.env.NO_OPEN) {
    const child = spawn("rundll32.exe", ["url.dll,FileProtocolHandler", url], {
      windowsHide: true,
      stdio: "ignore",
    });
    child.on("error", () => console.log("Open the address above in your browser."));
    child.unref();
  }
});
