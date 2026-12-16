import { chromium } from "playwright-core";
import { preview } from "vite";
import { readFileSync, mkdirSync } from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  base: "/portfolio/",
  preview: { host: "127.0.0.1", port: 0 },
});
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const url = server.resolvedUrls.local[0];
mkdirSync("results", { recursive: true });
const errors = [];
try {
  for (const width of [320, 375, 390, 430, 768, 1024, 1191, 1280, 1440, 1920]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(4500);
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text().slice(0, 140));
    });
    await page.goto(url);
    await page.waitForSelector(".network");
    await page.evaluate(() => document.fonts.ready);
    assert(
      await page.evaluate(() => {
        const heading = document.querySelector("h1");
        const accent = document.querySelector(".headline:last-child");
        if (
          !getComputedStyle(accent).fontFamily.includes("Instrument Serif") ||
          document.querySelector(".intro .name").textContent.trim() !==
            "I am Shovit."
        )
          return false;
        const line = parseFloat(getComputedStyle(heading).lineHeight);
        return (
          Array.from(document.fonts).some(
            (f) => f.family.includes("Space Grotesk") && f.status === "loaded",
          ) &&
          [...document.querySelectorAll(".headline")].every(
            (el) => el.offsetHeight < 1.3 * line,
          )
        );
      }),
      "Display font or hero wrapping at " + width,
    );
    const audit = await page.evaluate(() => {
      const sections = [
        ...document.querySelectorAll("main>section:not(#home)"),
      ];
      return {
        layout: sections.map((s, i) => {
          const h = s.querySelector("h2"),
            label = s.querySelector("small"),
            rect = s.getBoundingClientRect();
          return [
            Math.round(h.getBoundingClientRect().left - rect.left),
            Math.round(label.getBoundingClientRect().top - rect.top),
            getComputedStyle(h).fontSize,
            label.textContent.startsWith("0" + (i + 1) + " /"),
          ];
        }),
        broken: [...document.querySelectorAll('a[href^="#"]')]
          .filter((a) => !document.getElementById(a.hash.slice(1)))
          .map((a) => a.hash),
      };
    });
    assert.deepEqual(audit.broken, []);
    assert.equal(audit.layout.length, 8);
    assert.equal(
      new Set(audit.layout.map((r) => JSON.stringify(r))).size,
      1,
      JSON.stringify(audit.layout),
    );
    assert.equal(audit.layout[0][0], 0);
    assert(audit.layout[0][3]);
    const stats = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      document.querySelector("header").offsetHeight,
      performance.getEntriesByType("paint").map((e) => e.startTime),
      performance
        .getEntriesByType("resource")
        .some((e) => e.name.includes("Globe-")),
    ]);
    console.log(width, stats);
    assert(stats[0] <= width && stats[1] < 90 && !stats[3]);
    assert.equal(await page.locator("header .cv").count(), 0);
    assert.equal(await page.locator("#contact .cv").count(), 0);
    const edges = await page
      .locator("#certificates > h2, .cert-summary h3")
      .evaluateAll((elements) =>
        elements.map((el) => el.getBoundingClientRect().left),
      );
    assert(Math.abs(edges[0] - edges[1]) < 1, "Certificate title alignment");
    if (width === 1191)
      await page.screenshot({
        path: "results/header.png",
        clip: { x: 0, y: 0, width, height: 100 },
      });
    if (width < 1191) await page.click("#menu");
    await page.focus("#toggle-work");
    await page.keyboard.press("ArrowDown");
    await page.waitForSelector("#panel-work a:first-child:focus");
    await page.keyboard.press("ArrowDown");
    assert.equal(
      await page.locator(":focus").getAttribute("href"),
      "#frameworks",
    );
    await page.keyboard.press("Escape");
    assert(await page.locator("#toggle-work:focus").count());
    assert.equal(
      await page
        .locator(
          "#toggle-insights,#projects,#learn,#blog,a[href='#projects'],a[href='#learn'],a[href='#blog']",
        )
        .count(),
      0,
    );
    await page.click("#toggle-work");
    await page.click('#panel-work a[href="#frameworks"]');
    await page.waitForSelector("#toggle-work[data-current]", {
      state: "attached",
    });
    assert(await page.locator("#panel-work").isHidden());
    await page.click("header .brand");
    if (width < 1191) {
      await page.click("#menu");
      await page.waitForSelector("nav.open");
      if (width === 390) await page.screenshot({ path: "results/menu.png" });
      await page.keyboard.press("Escape");
      assert(await page.locator("nav").isHidden());
      await page.click("#menu");
      await page.click('nav a[href="#experience"]');
      assert(await page.locator("nav").isHidden());
      await page.click("header .brand");
    }
    if (width === 390 || width === 1440) {
      await page.screenshot({ path: "results/home" + width + ".png" });
      await page.evaluate(
        readFileSync("node_modules/axe-core/axe.min.js", "utf8"),
      );
      const check = async () =>
        assert.deepEqual(
          await page.evaluate(async () =>
            (
              await window.axe.run({
                runOnly: {
                  type: "tag",
                  values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"],
                },
              })
            ).violations.map((v) => [
              v.id,
              v.nodes.length,
              v.nodes[0].target.join(),
              v.nodes[0].failureSummary,
            ]),
          ),
          [],
        );
      await check();
      await page.click("#theme");
      await check();
      assert.equal(await page.locator(".node[href^='#skill']").count(), 4);
      assert.deepEqual(await page.locator(".switch button").allTextContents(), [
        "Trust network",
        "Terminal",
      ]);
      assert.equal(
        await page
          .locator(".intro .status,.intro .designation,.intro .past")
          .count(),
        0,
      );
      assert.equal(await page.locator("#home + #about").count(), 1);
      assert.equal(await page.locator("#about p").count(), 9);
      assert.equal(await page.locator(".academic li").count(), 4);
      assert.equal(await page.locator(".footer-nav a").count(), 5);
      assert.equal(await page.locator("#about aside").count(), 0);
      assert(
        (await page.innerText("#about")).includes("understand why it matters."),
      );
      await page.click(".switch button:last-child");
      await page.fill("#shell input", "help");
      await page.press("#shell input", "Enter");
      assert((await page.innerText("pre")).includes("clear"));
      await page.press("#shell input", "ArrowUp");
      assert.equal(await page.inputValue("#shell input"), "help");
      await page.fill("#shell input", "expe");
      await page.press("#shell input", "Tab");
      assert.equal(await page.inputValue("#shell input"), "experience");
      const companies = page.locator(".career-index button");
      const current = () =>
        page.locator(".career-panel:visible").getAttribute("id");
      assert.equal(await current(), "career-nike");
      assert.equal(await page.locator(".career-text h4").count(), 3);
      assert.equal(
        await page.locator(".career-index [data-reached=true]").count(),
        3,
      );
      await companies.last().press("Home");
      assert.equal(
        await page.locator(".career-index [data-reached=true]").count(),
        1,
      );
      assert.equal(await current(), "career-ey");
      assert(
        (await page.innerText("#career-ey")).includes("Quarterly Spot Awards"),
      );
      await companies.first().press("ArrowRight");
      assert.equal(await current(), "career-kpmg");
      await page.click('[aria-label="Next company"]');
      assert.equal(await current(), "career-nike");
      await page.click('[aria-label="Previous company"]');
      assert.equal(await current(), "career-kpmg");
      await companies.last().click();
      const nodes = page.locator(".primary-node");
      assert.equal(await nodes.count(), 6);
      for (let i = 0; i < 6; i++) {
        await nodes.nth(i).click();
        assert.equal(
          await nodes.nth(i).getAttribute("aria-label"),
          await page.innerText("#domain-panel h3"),
        );
        assert.equal(await page.locator("#domain-panel li").count(), 4);
        assert.equal(await page.locator(".orbit-map text").count(), 0);
        assert.equal(await page.locator(".domain-credentials a").count(), 0);
        assert.equal(
          await page.locator(".domain-credentials span").count(),
          i === 2 ? 2 : 1,
        );
      }
      await nodes.first().click();
      await nodes.first().press("ArrowRight");
      assert(
        (await page.innerText("#domain-panel")).includes(
          "Risk lifecycle management",
        ),
      );
      await page.click(".map-tools button:last-child");
      await nodes.last().click();
      assert(
        (await page.innerText("#domain-panel")).includes(
          "IT general controls testing",
        ),
      );
      await page.click(".map-tools button:last-child");
      await page.locator("#certificates").scrollIntoViewIfNeeded();
      await page.evaluate(() =>
        Promise.all(
          Array.from(document.querySelectorAll(".cert-sheet img"), (img) => {
            img.loading = "eager";
            return img.decode();
          }),
        ),
      );
      await page.screenshot({ path: "results/gallery" + width + ".png" });
      await page.click(".cert-actions .primary");
      await page.keyboard.press("ArrowRight");
      assert((await page.innerText("dialog h2")).includes("42001"));
      await page.keyboard.press("Escape");
      await page.waitForSelector("#certificates button:focus");
      await page.click(".cert-menu button");
      assert.equal(await page.locator("#cert-index button").count(), 7);
      await page.click("#cert-index button:nth-child(6)");
      assert(
        (await page.innerText(".cert-summary h3")).includes(
          "Cloud Practitioner",
        ),
      );
      for (let i = 0; i < 7; i++) {
        await page.locator(".cert-marks button").nth(i).click();
        assert.equal(await page.locator(".cert-actions a").count(), 0);
      }
      await page.locator('.cert-sheet[data-distance="0"] img').click();
      await page.click('button[aria-label="Zoom in"]');
      assert(await page.locator(".viewer-stage[data-zoomed=true]").count());
      await page.click('button[aria-label="Zoom out"]');
      assert.equal(
        await page.locator('button[aria-label="Zoom out"]:focus').count(),
        1,
      );
      await page.keyboard.press("ArrowRight");
      assert((await page.innerText("dialog h2")).includes("27001"));
      await page.keyboard.press("Escape");
      const areas = page.locator("#frameworks [role=tab]");
      assert.equal(await areas.count(), 3);
      await areas.first().press("ArrowDown");
      assert(
        (await page.innerText("#knowledge-1")).includes(
          "SEBI Cloud Adoption Framework",
        ),
      );
      await areas.last().click();
      assert((await page.innerText("#knowledge-2")).includes("Power BI"));
      await areas.last().press("Home");
      assert(
        (await page.innerText("#knowledge-0")).includes("PCI DSS Fundamentals"),
      );
      const voices = page.locator(".voices");
      assert.equal(await voices.locator(".voice-people button").count(), 5);
      await voices.locator(".voice-more:visible").click();
      assert(await voices.locator(".long-quote").count());
      await voices.getByLabel("Next recommendation").click();
      assert.equal(
        await voices.locator("strong:visible").innerText(),
        "Jeyapriya K",
      );
      await page.keyboard.press("ArrowLeft");
      assert.match(
        await voices.locator("strong:visible").innerText(),
        /Kenneth/,
      );
      let attempts = 0;
      await page.route("https://api.web3forms.com/**", async (route) => {
        const req = route.request();
        const headers = {
          "access-control-allow-origin": "*",
          "access-control-allow-headers": "content-type",
          "access-control-allow-methods": "POST, OPTIONS",
        };
        if (req.method() === "OPTIONS")
          return route.fulfill({ status: 204, headers });
        assert.equal(req.url(), "https://api.web3forms.com/submit");
        assert.equal(req.postDataJSON().email, "test@example.com");
        assert.equal(req.postDataJSON().message, "Test message");
        assert.match(req.postDataJSON().access_key, /^[a-f0-9-]{36}$/);
        assert.equal(req.postDataJSON().subject, "Portfolio enquiry | Contact");
        assert.equal(req.postDataJSON().name, "Example");
        attempts++;
        return route.fulfill({
          headers,
          json:
            attempts === 1
              ? { success: false, message: "Invalid request" }
              : attempts === 2
                ? { success: false }
                : { success: true },
        });
      });
      await page.click("#contactForm button");
      assert(await page.locator("#contactForm:invalid").count());
      for (const [name, value] of Object.entries({
        Name: "Example",
        Email: "test@example.com",
        Subject: "Contact",
        Message: "Test message",
      })) {
        await page.fill('[name="' + name + '"]', value);
      }
      for (const [name, bad] of Object.entries({
        Name: "   ",
        Email: "invalid",
        Subject: "  ",
        Message: "   ",
      })) {
        const field = page.locator('[name="' + name + '"]');
        const valid = await field.inputValue();
        await field.fill(bad);
        assert(await field.evaluate((el) => !el.validity.valid));
        await field.fill(valid);
      }
      await page.click("#contactForm button");
      await page.waitForSelector("#contactForm .recovery");
      assert.equal(await page.inputValue('[name="Message"]'), "Test message");
      assert.match(
        await page.innerText("#contactForm output"),
        /could not be confirmed/,
      );
      await page.click("#contactForm .send");
      await page.waitForSelector(
        '#contactForm output:has-text("could not be confirmed")',
      );
      assert.equal(await page.inputValue("[name=Message]"), "Test message");
      await page.click("#contactForm .send");
      await page.waitForSelector('#contactForm .send:has-text("Message sent")');
      assert.equal(attempts, 3);
      assert.equal(await page.inputValue("[name=Message]"), "");
      assert.equal(
        await page
          .locator("a[href*=resume],a[href*=certificates]")
          .evaluateAll(
            (links) =>
              links.filter((a) => a.pathname.includes("/assets/")).length,
          ),
        0,
      );
    }
    await page.close();
  }
  for (const width of [375, 1280]) {
    const reader = await browser.newPage({
      viewport: { width, height: 850 },
      reducedMotion: "reduce",
    });
    reader.on("pageerror", (e) => errors.push(e.message));
    await reader.goto(url);
    await reader.click(".all-posts");
    await reader.waitForSelector(".catalog");
    await reader.click(".writing summary");
    assert(await reader.isVisible(".writing-grid aside"));
    await reader.click(".writing summary");
    for (const button of await reader
      .locator(".topics button[data-topic]:not([data-topic=''])")
      .all()) {
      await button.click();
      const visible = await reader
        .locator(".catalog a:visible")
        .evaluateAll((links) => links.map((a) => a.dataset.topic));
      assert.deepEqual(
        [...new Set(visible)],
        [await button.getAttribute("data-topic")],
      );
    }
    await reader.click('.topics button[data-topic=""]');
    const articles = await reader
      .locator(".catalog a")
      .evaluateAll((links) => links.map((a) => a.href));
    assert(articles.length >= 5);
    for (const link of articles) {
      assert(link.startsWith(url + "insights/"));
      await reader.goto(link);
      await reader.waitForSelector("article");
      await reader.evaluate(() =>
        Promise.all(
          [...document.images].map((img) => {
            img.loading = "eager";
            return img.decode();
          }),
        ),
      );
      assert(
        await reader.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      assert.equal(await reader.locator(".more a").count(), 2);
      assert.equal(await reader.locator(".save").count(), 0);
      await reader.click("#size");
      await reader.reload();

      assert.equal(await reader.getAttribute("#size", "aria-pressed"), "true");
      await reader.click("#size");
      if (width < 900) await reader.click("summary");
      await reader.locator("details a").first().click();
      await reader.waitForURL("**/#part-1");
      await reader.click("#theme");
    }
    await reader.click(".back");
    await reader.waitForSelector(".catalog");
    assert.equal(await reader.locator(".catalog .saved").count(), 0);
    await reader.close();
  }
  const plain = await browser.newPage({ javaScriptEnabled: false });
  await plain.goto(url);
  assert.equal(await plain.locator("#certificates article").count(), 7);
  await plain.close();
  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  await mobile.goto(url);
  await mobile.waitForSelector(".sphere canvas");
  const frame = () =>
    mobile.locator(".sphere canvas").evaluate((c) => c.toDataURL());
  const before = await frame();
  await mobile.waitForTimeout(300);
  assert(before !== (await frame()), "Mobile globe rotates");
  await mobile.click(".network .pause");
  await mobile.waitForTimeout(150);
  const still = await frame();
  await mobile.waitForTimeout(200);
  assert(still === (await frame()), "Mobile pause");
  assert(
    !(await mobile.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .some((e) => e.name.includes("Globe-")),
    )),
  );
  await mobile.close();
  const page = await browser.newPage({
    viewport: { width: 1440, height: 920 },
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 150));
  });
  await page.goto(url);
  await page.waitForTimeout(3200);
  console.log(
    "canvas",
    await page.locator(".sphere canvas").count(),
    "FCP",
    await page.evaluate(
      () =>
        performance.getEntriesByName("first-contentful-paint")[0]?.startTime,
    ),
  );
  await page.screenshot({ path: "results/desktop.png" });
  await page.click("#theme");
  await page.waitForTimeout(500);
  await page.screenshot({ path: "results/light.png" });
  await page.locator(".cert-wall").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1900);
  const bounds = await page.locator(".cert-wall").boundingBox();
  await page.mouse.click(
    bounds.x + bounds.width * 0.77,
    bounds.y + bounds.height / 2,
  );
  assert((await page.innerText(".cert-summary h3")).includes("42001"));
  await page.waitForTimeout(680);
  await page.mouse.move(
    bounds.x + bounds.width / 2,
    bounds.y + bounds.height / 2,
  );
  await page.mouse.down();
  await page.mouse.move(
    bounds.x + bounds.width / 2 + 115,
    bounds.y + bounds.height / 2,
    { steps: 8 },
  );
  await page.mouse.up();
  assert((await page.innerText(".cert-summary h3")).includes("27001"));
  await page.click("#toggle-work");
  await page.click('nav a[href="#expertise"]');
  await page.waitForTimeout(1800);
  console.log(
    "anchor",
    await page.evaluate(
      () => document.querySelector("#expertise").getBoundingClientRect().top,
    ),
  );
} finally {
  console.log("errors", Array.from(new Set(errors)).slice(0, 6));
  await browser.close();
  server.httpServer.close();
}
assert.equal(errors.length, 0);
