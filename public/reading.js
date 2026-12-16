const root = document.documentElement;
let light = matchMedia("(prefers-color-scheme:light)").matches;
try {
  light = (localStorage.theme || (light ? "light" : "dark")) === "light";
} catch {}
function theme() {
  root.classList.toggle("light", light);
  const button = document.querySelector("#theme");
  if (button) button.textContent = light ? "☾" : "☼";
}
theme();
addEventListener("DOMContentLoaded", () => {
  theme();
  document.querySelector("#theme").onclick = () => {
    light = !light;
    theme();
    try {
      localStorage.theme = light ? "light" : "dark";
    } catch {}
  };
  const topics = document.querySelector(".topics");
  if (topics) {
    const note = document.querySelector(".writing");
    if (location.hash === "#" + note.id) note.open = true;
    const cards = [...document.querySelectorAll(".catalog .story-link")];
    const buttons = [...topics.querySelectorAll("button")];
    function filter(topic) {
      for (const button of buttons)
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.topic === topic),
        );
      const shown = cards.filter(
        (card) => !topic || card.dataset.topic === topic,
      );
      for (const card of cards) {
        card.hidden = !shown.includes(card);
        card.classList.toggle(
          "featured",
          shown.length % 2 === 1 && card === shown[0],
        );
      }
      topics.querySelector("[role=status]").textContent =
        shown.length === 1 ? "1 article" : shown.length + " articles";
    }
    for (const button of buttons)
      button.onclick = () => {
        const url = new URL(location.href);
        const topic = button.dataset.topic;
        if (topic) url.searchParams.set("topic", topic);
        else url.searchParams.delete("topic");
        url.hash = "";
        history.replaceState(null, "", url);
        filter(topic);
      };
    const initial = new URLSearchParams(location.search).get("topic");
    filter(
      buttons.find((b) => b.dataset.topic === initial)?.dataset.topic || "",
    );
    topics.hidden = false;
  }
  const article = document.querySelector("article");
  if (!article) return;
  const size = document.querySelector("#size");
  function resize(large) {
    size.setAttribute("aria-pressed", large);
    root.classList.toggle("large", large);
  }
  try {
    resize(localStorage.readerSize === "large");
  } catch {}
  size.onclick = () => {
    const anchor = [...article.children].find(
      (el) => el.getBoundingClientRect().bottom > 150,
    );
    const y = anchor?.getBoundingClientRect().top;
    resize(!root.classList.contains("large"));
    if (anchor && y < innerHeight)
      scrollBy({
        top: anchor.getBoundingClientRect().top - y,
        behavior: "instant",
      });
    update();
    try {
      localStorage.readerSize = root.classList.contains("large")
        ? "large"
        : "default";
    } catch {}
  };
  const toc = document.querySelector("details"),
    mobile = matchMedia("(max-width:900px)");
  function layout() {
    toc.open = !mobile.matches;
  }
  layout();
  mobile.addEventListener("change", layout);
  const links = [...toc.querySelectorAll("a")],
    headings = [...article.querySelectorAll("h2")];
  toc.addEventListener("click", (e) => {
    if (mobile.matches && e.target.closest("a")) {
      e.preventDefault();
      toc.open = false;
      location.hash = e.target.closest("a").hash;
    }
  });
  document.addEventListener("click", (e) => {
    if (mobile.matches && !toc.contains(e.target)) toc.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (mobile.matches && toc.open && e.key === "Escape") {
      toc.open = false;
      toc.querySelector("summary").focus();
    }
  });
  const bar = document.querySelector(".progress");
  let active = -1;
  function update() {
    const end = article.getBoundingClientRect().bottom + scrollY - innerHeight;
    bar.style.transform =
      "scaleX(" + Math.max(0, Math.min(1, scrollY / Math.max(1, end))) + ")";
    const i = headings.findLastIndex(
      (h) => h.getBoundingClientRect().top <= (mobile.matches ? 165 : 130),
    );
    if (active !== i) {
      links[active]?.removeAttribute("aria-current");
      links[i]?.setAttribute("aria-current", "location");
      active = i;
    }
  }
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
  document.fonts.ready.then(update);
  new ResizeObserver(update).observe(article);
  const copy = document.querySelector(".copy");
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.origin + location.pathname);
      copy.textContent = "Link copied ✓";
      setTimeout(() => (copy.textContent = "Copy link"), 2000);
    } catch {
      prompt("Copy article link", location.origin + location.pathname);
    }
  };
});
