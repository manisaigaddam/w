import { chromium } from "playwright-core";
import { server } from "../scripts/preview.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
const { programs } = JSON.parse(fs.readFileSync("content/content.json"));
const paths = [
  "/",
  "/about/",
  "/programs/",
  ...programs.map((p) => "/programs/" + p.slug + "/"),
  "/faq/",
  "/contact/",
  "/thank-you/",
  "/terms/",
  "/privacy/",
  "/404.html",
];
const browser = await chromium.launch({ channel: "chrome" });
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = "http://127.0.0.1:" + server.address().port;
const errors = [],
  titles = new Set();
try {
  const page = await browser.newPage({
    reducedMotion: "reduce",
    colorScheme: "light",
  });
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 140));
  });
  await page
    .context()
    .route("**/*", (route) =>
      route.request().url().startsWith(base) ? route.continue() : route.abort(),
    );
  for (const path of paths) {
    const response = await page.goto(base + path);
    assert.equal(response.status(), 200, path);
    assert.equal(await page.locator("h1").count(), 1, path);
    const title = await page.title();
    assert(!titles.has(title), title);
    titles.add(title);
    await page.evaluate(async () => await document.fonts.ready);
    const issue = await page.evaluate(async () => {
      const problems = [];
      if (
        document.querySelector(
          ".dock, .goals, .ribbon, .pauseMotion, .actions a[href*='wa.me']",
        )
      )
        problems.push("obsolete call to action");
      for (const el of document.querySelectorAll(
        "header .plate, .tools button",
      )) {
        const style = getComputedStyle(el);
        if (
          style.borderTopWidth !== "0px" ||
          style.backgroundColor !== "rgba(0, 0, 0, 0)"
        )
          problems.push("unexpected header border or background");
      }
      const wa = document.querySelectorAll("a.whatsapp");
      if (
        wa.length !== 1 ||
        wa[0].hostname !== "wa.me" ||
        getComputedStyle(wa[0]).position !== "fixed"
      )
        problems.push("floating WhatsApp link");
      for (const a of document.querySelectorAll("a")) {
        if (
          a.hostname === "wa.me" &&
          (a.pathname !== "/917207325566" ||
            a.target !== "_blank" ||
            !a.relList.contains("noopener") ||
            !a.relList.contains("noreferrer"))
        )
          problems.push(a.href);
        if (a.origin === location.origin) {
          const resp = await fetch(a.href);
          if (!resp.ok) problems.push(a.href);
          if (
            a.hash &&
            !new DOMParser()
              .parseFromString(await resp.text(), "text/html")
              .getElementById(a.hash.slice(1))
          )
            problems.push(a.href);
        }
      }
      for (const img of document.images) {
        img.loading = "eager";
        try {
          await img.decode();
        } catch {
          problems.push(img.src);
        }
      }
      if (
        /\[PENDING|\[CONFIRM|\bcure\b|\breverse\b|guaranteed|�/i.test(
          document.body.innerText,
        )
      )
        problems.push("copy");
      if (document.getAnimations().length) problems.push("motion");
      return problems;
    });
    if (issue.length) errors.push([path, issue]);
    const program = programs.find((p) => path === "/programs/" + p.slug + "/");
    if (program) {
      const href = await page.locator(".whatsapp").getAttribute("href");
      assert.equal(
        new URL(href).searchParams.get("text"),
        program.whatsappMessage,
      );
    }
    for (const width of [1280, 768, 375, 360, 320]) {
      await page.setViewportSize({ width, height: 850 });
      const headerFits = await page
        .locator("header .plate, .tools > *")
        .evaluateAll((controls) => {
          const bar = document.querySelector(".bar").getBoundingClientRect();
          let right = bar.left;
          return controls.every((el) => {
            const rect = el.getBoundingClientRect();
            if (!rect.width && innerWidth >= 1024 && el.matches(".mobile"))
              return true;
            const fits =
              rect.width > 0 &&
              rect.left >= right &&
              rect.right <= bar.right + 0.5;
            right = rect.right;
            return fits;
          });
        });
      assert(headerFits, path + " header at " + width);
      let overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      );
      if (path === "/") {
        assert.equal(
          await page.locator(".h-programs [data-program]").count(),
          4,
        );
        assert.equal(await page.locator(".h-faq details").count(), 6);
        assert.equal(
          await page.locator(".h-columns > :last-child .h-socials svg").count(),
          4,
        );
        assert.equal(
          await page.locator(".h-columns > :first-child p").count(),
          1,
        );
        assert.equal(
          await page.locator('link[rel="icon"][href*="icon.png"]').count(),
          1,
        );
        assert.equal(
          await page.locator(".numbers,.rot,.floating,.ring").count(),
          0,
        );
        assert(
          await page.locator(".whatsapp").evaluate((el) => {
            const rect = el.getBoundingClientRect();
            return (
              rect.bottom > innerHeight - 40 &&
              rect.right > innerWidth - 40 &&
              document
                .elementFromPoint(
                  rect.x + rect.width / 2,
                  rect.y + rect.height / 2,
                )
                ?.closest("a") === el
            );
          }),
          "WhatsApp at " + width,
        );
      }
      if (overflow) errors.push([path, width, "overflow"]);
      if (
        process.env.SHOTS &&
        ["/", "/about/", "/programs/weight-loss/", "/contact/"].includes(path)
      )
        await page.screenshot({
          path: ".work/" + path.replaceAll("/", "-") + width + ".jpg",
          quality: 85,
        });
    }
    console.log("Checked", path);
  }
  await page.goto(base + "/");
  await page.getByRole("link", { name: "Explore Programs" }).click();
  await page.waitForURL(base + "/programs/");
  await page.goto(base + "/");
  await page.locator(".h-options label").nth(2).click();
  assert(await page.locator(".h-options input").nth(2).isChecked());
  assert.equal(
    await page
      .locator(".h-options img")
      .nth(2)
      .evaluate((el) => getComputedStyle(el).opacity),
    "1",
  );
  if (await page.locator("#reviews").count()) {
    const { stories, reviews } = JSON.parse(
      fs.readFileSync("content/clients.json"),
    );
    assert.equal(await page.locator(".h-gallery").count(), 1);
    assert.equal(await page.locator(".h-track figure").count(), stories.length);
    assert.equal(
      await page.locator(".h-track > blockquote").count(),
      reviews.filter((r) => !r[3]).length,
    );
    assert.equal(
      await page.locator(".h-track figure img").count(),
      2 * stories.length,
    );
    for (const [i, [name, start, end]] of stories.entries()) {
      const card = page
        .locator(".h-comparison")
        .filter({ has: page.locator('[data-pair="' + i + '"]') });
      assert.deepEqual(
        await card.locator(".h-photo strong").allTextContents(),
        [start + " kg", end + " kg"],
      );
      assert.equal(
        await card.locator("figcaption small").textContent(),
        start - end + " kg lost in 3 months",
      );
      assert((await card.locator("figcaption").textContent()).includes(name));
      assert.equal(
        await card.locator("button, a, dialog, blockquote").count(),
        0,
      );
    }
    assert.deepEqual(
      await page.locator(".h-review cite small").allTextContents(),
      reviews.filter((r) => !r[3]).map((r) => r[2]),
    );
    const homeUrl = page.url();
    await page.locator(".h-comparison").first().click();
    assert.equal(page.url(), homeUrl);
    assert.equal(await page.locator("dialog[open]").count(), 0);
    assert.equal(await page.locator(".h-pause").count(), 0);
    await page.getByRole("button", { name: "Next story" }).click();
    await page.waitForFunction(
      () => document.querySelector(".h-track").scrollLeft > 0,
    );
    await page.getByRole("button", { name: "Previous story" }).click();
    await page.waitForFunction(
      () => document.querySelector(".h-track").scrollLeft === 0,
    );
  }
  await page.locator(".h-faq summary").first().click();
  assert(
    await page
      .locator(".h-faq details")
      .first()
      .evaluate((el) => el.open),
  );
  await page.locator(".h-title .h-link").click();
  await page.waitForURL(base + "/programs/");
  assert.equal(
    await page.locator(".programs .program").count(),
    programs.length,
  );
  await page.goto(base + "/");
  const lines = page.locator(".menuLines span");
  assert.equal(await lines.count(), 3);
  assert(
    await lines.evaluateAll((els) =>
      els.every((el) => el.offsetWidth > el.offsetHeight),
    ),
  );
  await page.getByLabel("Menu", { exact: true }).click();
  assert.equal(
    await lines.nth(1).evaluate((el) => getComputedStyle(el).opacity),
    "0",
  );
  assert(await page.locator("#nav").isVisible());
  await page.getByRole("button", { name: "Programs", exact: true }).click();
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".options").count(), 0);
  await page.keyboard.press("Escape");
  assert(await page.locator("#nav").isHidden());
  assert.equal(
    await lines.nth(1).evaluate((el) => getComputedStyle(el).opacity),
    "1",
  );
  /* Light/dark theme toggle commented out in UI — check disabled accordingly.
  await page.locator(".theme").click();
  await page.reload();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  await page.locator(".theme").click();
  */
  const clock = await browser.newPage();
  await clock.clock.setFixedTime(new Date("2026-12-19T03:30:00Z"));
  await clock.goto(base + "/contact/");
  await clock
    .getByText(/Open today/)
    .first()
    .waitFor({ timeout: 4000 });
  for (const time of ["2026-12-19T12:00:00Z", "2026-12-20T04:00:00Z"]) {
    await clock.clock.setFixedTime(new Date(time));
    await clock.reload();
    await clock
      .getByText(/closed now/)
      .first()
      .waitFor({ timeout: 4000 });
  }
  await clock.close();
  await page.goto(base + "/programs/weight-loss/");
  // Intercept the new tab locally so no message or request goes to WhatsApp.
  await page
    .context()
    .route("https://wa.me/**", (r) =>
      r.fulfill({ contentType: "text/plain", body: "Local test" }),
    );
  const [popup] = await Promise.all([
    page.waitForEvent("popup"),
    page.locator(".whatsapp").click(),
  ]);
  await popup.waitForURL("https://wa.me/**");
  assert.equal(await popup.evaluate(() => window.opener), null);
  await popup.close();
  assert.equal(page.url(), base + "/programs/weight-loss/");
  const option = page.locator(".seg button").last();
  if (await page.locator(".timeline").count())
    assert.equal(await page.locator(".timeline li").count(), 5);
  await option.click();
  if (await page.locator(".timeline").count())
    assert.equal(await page.locator(".timeline li").count(), 3);
  assert.equal(
    await page.locator(".option").last().getAttribute("aria-pressed"),
    "true",
  );
  await page.locator("summary").first().focus();
  await page.keyboard.press("Enter");
  assert(
    await page
      .locator("details")
      .first()
      .evaluate((d) => d.open),
  );
  await page.locator("header .pri").click();
  await page.waitForURL(/contact/);
  await page.waitForFunction(
    () => document.querySelector("select")?.value === "weight-loss",
  );
  assert.equal(await page.locator("input[name=website]").isVisible(), false);
  await page.locator("form button").click();
  assert.equal(await page.locator("form [role=alert]").count(), 3);
  await page.fill("#fullName", "Local Test");
  await page.fill("#phone", "+91 9000000000");
  await page.fill("#email", "test@example.org");
  if (process.env.MOCK) {
    let fail = true;
    await page.route("**/test-enquiry", async (r) => {
      assert.equal(r.request().postDataJSON().program, "Weight Loss Challenge");
      await r.fulfill({ json: { success: !fail } });
    });
    await page.locator("form button").click();
    await page.locator("form .feedback").waitFor();
    assert.equal(await page.inputValue("#fullName"), "Local Test");
    fail = false;
    await page.locator("form button").click();
    await page.waitForURL("**/thank-you/");
  } else {
    assert.match(
      await page.locator("form button").innerText(),
      /Prepare email/,
    );
    await page.locator("form button").click();
    assert.match(
      await page.locator("form .feedback a").getAttribute("href"),
      /^mailto:/,
    );
  }
  assert.deepEqual(errors, []);
  console.log("All checks passed");
} finally {
  await browser.close();
  server.close();
}
