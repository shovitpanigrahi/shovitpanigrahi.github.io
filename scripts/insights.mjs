import { readFileSync, readdirSync } from "node:fs";
import { cover, edition } from "./covers.mjs";
import { writing } from "./writing.mjs";
const topics = new Map([
  ["Security governance", "Governance & Risk"],
  ["Third-party risk", "Governance & Risk"],
  ["Regulatory compliance", "Audit & Assurance"],
  ["AI governance", "AI Governance"],
  ["Business resilience", "Resilience"],
  ["Cloud resilience", "Resilience"],
]);
function filters(posts) {
  const names = [...new Set(posts.map((p) => p.topic))].sort();
  return `<div hidden class="topics" role="group" aria-label="Filter insights by topic">
    <button aria-pressed="true" data-topic="">All insights</button>
    ${names.map((name) => `<button aria-pressed="false" data-topic="${name}">${name}</button>`).join("")}
    <span role="status"></span></div>`;
}
const esc = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const relative = (html, prefix) =>
  html.replace(/(href|src)="\//g, '$1="' + prefix);
const base = "https://shovitpanigrahi.github.io";
function table(block) {
  const [head, divider, ...rows] = block.split("\n").map((row) =>
    row
      .trim()
      .slice(1, -1)
      .split("|")
      .map((cell) => cell.trim()),
  );
  if (
    !divider?.every((cell) => /^---+$/.test(cell)) ||
    !rows.length ||
    rows.some((row) => row.length !== head.length)
  )
    throw Error("Invalid table: " + head[0]);
  return `<div class="comparison" tabindex="0" role="region" aria-label="${head.join(" / ")}"><table><thead><tr>${head.map((cell) => `<th scope="col">${cell}</th>`).join("")}</tr></thead><tbody>${rows.map(([first, ...cells]) => `<tr><th scope="row">${first}</th>${cells.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function read(file) {
  const slug = file.replace(/^\d+-/, "").slice(0, -3);
  const [heading, deck, meta, ...blocks] = readFileSync(
    "articles/" + file,
    "utf8",
  )
    .trim()
    .split(/\r?\n\s*\r?\n/)
    .map((t) => t.trim());
  if (!/^[a-z0-9-]+$/.test(slug) || !heading.startsWith("# ") || !blocks.length)
    throw Error("Invalid article " + file);
  const [category, series] = meta.split(" | ");
  const toc = [];
  let references = false;
  const body = blocks
    .map((line) => {
      const s = esc(line).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      if (s.startsWith("|")) return table(s);
      if (s.startsWith("## ")) {
        const label = s.slice(3),
          id = "part-" + (toc.length + 1);
        toc.push('<a href="#' + id + '">' + label + "</a>");
        references = label.startsWith("References");
        return '<h2 id="' + id + '">' + label + "</h2>";
      }
      if (s.startsWith("### ")) return "<h3>" + s.slice(4) + "</h3>";
      if (s.startsWith("> "))
        return "<blockquote>" + s.slice(2) + "</blockquote>";
      if (s.startsWith("! ")) return "<aside>" + s.slice(2) + "</aside>";
      if (s.startsWith("- "))
        return (
          "<ul><li>" +
          s
            .slice(2)
            .replace(/^([^:]{1,32}:|\w+ friction )/, "<strong>$1</strong>") +
          "</li></ul>"
        );
      return (
        "<p" +
        (references ? ' class="reference"' : "") +
        ">" +
        s.replace(/https:\/\/[^\s<]+/g, '<a href="$&">$&</a>') +
        "</p>"
      );
    })
    .join("\n")
    .replaceAll("</ul>\n<ul>", "\n");
  return {
    slug,
    style: edition(slug).style,
    title: esc(heading.slice(2)),
    deck: esc(deck),
    category: esc(category),
    topic: esc(topics.get(category) ?? category),
    series: series ? esc(series) : "",
    minutes: Math.ceil(blocks.join(" ").split(/\s+/).length / 210),
    body,
    toc: toc.join(""),
    url: "/insights/" + slug + "/",
  };
}
function illustration(p) {
  return (
    '<div class="print"><img loading="lazy" width="960" height="540" alt="" src="' +
    p.url +
    'cover.svg"></div>'
  );
}
function card(p) {
  return (
    `<a class="story-link" style="${p.style}" data-topic="${p.topic}" data-story="` +
    p.slug +
    '" href="' +
    p.url +
    '">' +
    illustration(p) +
    '<div><div class="kicker">' +
    p.category +
    "<i></i>" +
    p.minutes +
    " min read</div><h3>" +
    p.title +
    "</h3><p>" +
    p.deck +
    "</p><span>Read article ↗</span></div></a>"
  );
}
function page(posts, p) {
  const title = p?.title || "Insights",
    url = p?.url || "/insights/",
    desc =
      p?.deck ||
      "Essays on third-party risk, AI governance and security by Shovit Panigrahi.";
  const contents = p
    ? '<a class="back" href="/insights/">← All insights</a><div class="opening"><header><div class="kicker">' +
      p.category +
      (p.series ? " · " + p.series : "") +
      "</div><h1>" +
      title +
      "</h1><p>" +
      desc +
      '</p><div class="byline">Shovit <i></i>' +
      p.minutes +
      ' min read</div></header><div class="banner">' +
      illustration(p).replace("lazy", "eager") +
      '</div></div><div class="reading"><nav aria-label="Article contents"><details open><summary>In this article</summary>' +
      p.toc +
      '</details><div class="tools"><button class="copy">Copy link</button></div></nav><article>' +
      p.body +
      '<div class="finish" aria-hidden="true">✦</div><a class="writing-link" href="/insights/#behind-the-insights">Behind the Insights · How I use AI ↗</a></article></div><h2 class="related">Keep reading.</h2><div class="more">' +
      posts
        .filter((x) => x !== p)
        .slice(0, 2)
        .map(card)
        .join("") +
      "</div>"
    : '<header class="library"><div class="kicker">Shovit / Insights</div><h1>Perspectives on <em>security.</em></h1></header>' +
      writing +
      filters(posts) +
      '<div class="catalog">' +
      posts.map(card).join("") +
      "</div>";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | Shovit Panigrahi</title><meta name="description" content="${desc}"><link rel="canonical" href="${base + url}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${base + url}"><meta property="og:type" content="${p ? "article" : "website"}"><link rel="icon" href="/assets/icons/sp.svg"><link rel="stylesheet" href="/reading.css"><script src="/reading.js"></script></head><body id="top" style="${p?.style || ""}" data-story="${p?.slug || ""}"><div class="mast"><div><a class="logo" href="/">Shovit.</a><a href="/">Portfolio</a><a href="/insights/">Insights</a>${p ? '<button id="size" aria-pressed="false" aria-label="Larger article text" title="Larger text">Aa</button>' : ""}<button id="theme" aria-label="Switch colour theme"></button></div><div class="progress"></div></div><main>${contents}</main><footer><a href="/">Shovit.</a><a href="#top">Back to top ↑</a></footer></body></html>`;
}
export default function insights() {
  const build = () => {
    const posts = readdirSync("articles")
      .filter((n) => /^\d+-.+\.md$/.test(n))
      .sort((a, b) => parseInt(b) - parseInt(a))
      .map(read);
    if (new Set(posts.map((p) => p.slug)).size !== posts.length)
      throw Error("Duplicate article slug");
    const pages = new Map([
      ["/insights/index.html", relative(page(posts), "../")],
    ]);
    for (const p of posts) {
      pages.set(p.url + "index.html", relative(page(posts, p), "../../"));
      pages.set(p.url + "cover.svg", cover(p.slug));
    }
    return {
      pages,
      home: relative(posts.slice(0, 3).map(card).join(""), "./"),
    };
  };
  let data = build();
  const id = "virtual:insights";
  return {
    name: "portfolio-insights",
    resolveId(key) {
      if (key === id) return "\0" + id;
    },
    load(key) {
      if (key === "\0" + id)
        return "export default " + JSON.stringify(data.home);
    },
    generateBundle() {
      for (const [name, source] of data.pages)
        this.emitFile({ type: "asset", fileName: name.slice(1), source });
    },
    configureServer(server) {
      server.watcher.add("articles");
      server.watcher.on("all", (_, file) => {
        if (!file.endsWith(".md")) return;
        data = build();
        const m = server.moduleGraph.getModuleById("\0" + id);
        if (m) server.moduleGraph.invalidateModule(m);
        server.ws.send({ type: "full-reload" });
      });
      server.middlewares.use((req, res, next) => {
        let path = req.url.split("?")[0];
        if (path.endsWith("/")) path += "index.html";
        if (!data.pages.has(path)) return next();
        res.setHeader(
          "Content-Type",
          path.endsWith(".svg") ? "image/svg+xml" : "text/html; charset=utf-8",
        );
        res.end(data.pages.get(path));
      });
    },
  };
}
