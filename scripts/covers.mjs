const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
// Cover endpoints followed by the two light-theme text colours.
const editions = new Map([
  ["the-expiry-date-of-trust", [0, "#4effbc", "#09c8fc", "#006a52", "#2450a9"]],
  ["one-model-five-risks", [1, "#b7a6ff", "#8bbcff", "#5e42b0", "#215caa"]],
  ["security-and-innovation", [2, "#ffaf72", "#ff7771", "#9b411c", "#a92f47"]],
  [
    "cloud-recovery-responsibility",
    [3, "#74e6ff", "#699cff", "#0859a0", "#3646a1"],
  ],
  [
    "the-disaster-after-disaster-recovery",
    [4, "#ffdd83", "#ff9567", "#884307", "#a43727"],
  ],
  ["purchase-order-assurance", [5, "#c1fa79", "#44e09b", "#41650c", "#006045"]],
  [
    "regulatory-gap-assessment",
    [6, "#ff9cc9", "#df83ff", "#982561", "#71329d"],
  ],
]);

export function edition(slug) {
  // The permanent slug keeps generated artwork stable when posts are reordered.
  const seed = [...slug].reduce(
    (n, c) => (Math.imul(n, 31) + c.charCodeAt(0)) >>> 0,
    0,
  );
  const hue = (seed % 3600) / 10;
  const [kind, a, b, lightA, lightB] = editions.get(slug) ?? [
    7,
    `hsl(${hue},90%,75%)`,
    `hsl(${hue + 42},88%,71%)`,
    `hsl(${hue},70%,27%)`,
    `hsl(${hue + 42},70%,27%)`,
  ];
  return {
    kind,
    a,
    b,
    seed,
    style: `--story-a:${a};--story-b:${b};--light-a:${lightA};--light-b:${lightB}`,
  };
}

function generatedArt(seed) {
  const lobes = 3 + (seed % 6);
  const radius = 85 + (seed % 28);
  return repeat(
    lobes,
    (i) => `<g transform="rotate(${(360 * i) / lobes})">
    ${repeat(12, (j) => `<ellipse cy="-${radius}" rx="${16 + j * 5}" ry="${198 - radius}" transform="rotate(${j * (1 + (seed % 4))})" opacity=".62"/>`)}
    <circle cy="-198" r="6" fill="white"/></g>`,
  );
}

export function cover(slug) {
  const { kind, a, b, seed } = edition(slug);
  const art = [
    () => `<circle r="211" stroke-dasharray="1 7"/>${repeat(60, (i) => `<path transform="rotate(${6 * i})" d="M0 -193V-${i % 5 ? 185 : 170}" stroke-width="${i % 5 ? 1 : 3}"/>`)}
 ${repeat(34, (i) => `<ellipse rx="${40 + i * 3.6}" ry="152" transform="rotate(${i * 4})" opacity=".48"/>`)}
 <path d="M-88 -64L0 0 76 -119" stroke="#eeffff" stroke-width="5" stroke-linecap="round"/><circle r="10" fill="${a}"/><circle r="157" stroke-width="5" stroke-dasharray="227 900" transform="rotate(-90)"/><circle cy="-157" r="9" fill="white"/>`,
    () =>
      `${repeat(5, (i) => `<g transform="rotate(${72 * i})">${repeat(20, (j) => `<ellipse cy="-105" rx="${28 + j * 3}" ry="103" transform="rotate(${j * 1.4})" opacity=".55"/>`)}<circle cy="-208" r="9" fill="white"/><circle cy="-208" r="19"/></g>`)}<circle r="23" fill="${a}"/>`,
    () =>
      `${repeat(49, (i) => `<path d="M-530 ${i * 11 - 264} C-160 ${i * 12 - 295} -165 ${i * 1.2 - 30} 0 ${i * 1.2 - 30} S190 ${245 - i * 11} 530 ${245 - i * 11}" opacity=".78"/>`)}${repeat(7, (i) => `<ellipse cx="${i * 30 - 90}" rx="40" ry="${72 + Math.abs(3 - i) * 22}" opacity=".75"/>`)}<path d="M-345 0H343l-20 -16m20 16 -20 16" stroke="white" stroke-width="3"/>`,
    () =>
      `<g stroke-width="1.6">${repeat(5, (i) => `<g transform="translate(0 ${i * 44 - 84})"><path fill="#081b32" fill-opacity=".86" d="M-182 0 0 -66 182 0 0 66Z"/>${repeat(7, (j) => `<path opacity=".42" d="M${-159 + j * 22} ${-8 - j * 8}l182 66"/>`)}<circle cx="182" r="4" fill="white"/></g>`)}<path stroke-dasharray="4 6" d="M-182 -84V92M182 -84V92M0 -152V166"/><circle cy="-151" r="6" fill="white"/></g>`,
    () =>
      `<g>${repeat(4, (i) => `<circle r="${90 + i * 30}" stroke-width="13" opacity=".15"/><circle r="${90 + i * 30}" stroke-width="13" stroke-linecap="round" transform="rotate(-90)" pathLength="100" stroke-dasharray="${[33, 50, 58, 97][i]} 100"/>`)}<path d="M-260 0H-48l19 -28 24 69 23 -98 24 57H260" stroke="white" stroke-width="3"/><circle r="6" cx="260" fill="white"/></g>`,
    purchaseOrder,
    regulatoryRoadmap,
    () => generatedArt(seed),
  ][kind]();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><defs>
 <radialGradient id="bg"><stop stop-color="${b}" stop-opacity=".23"/><stop offset="1" stop-color="#05111e" stop-opacity="0"/></radialGradient>
 <linearGradient id="g" gradientUnits="userSpaceOnUse" x1="-155" y1="-160" x2="170" y2="150"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
 <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="1" fill="${a}" opacity=".25"/></pattern></defs>
 <path fill="#071421" d="M0 0h960v540H0z"/><path fill="url(#dots)" d="M0 0h960v540H0z"/><path fill="url(#bg)" d="M0 0h960v540H0z"/>
 <g transform="translate(480 270)" stroke="url(#g)" stroke-width="1.4" fill="none">
 <circle r="300" opacity=".22"/><circle r="395" opacity=".12"/><path opacity=".3" d="M-480 0H480M0 -270V270"/>
 ${repeat(4, (i) => `<path transform="scale(${i % 2 ? 1 : -1} ${i > 1 ? 1 : -1})" d="M395 201h22m-11 -11v22"/>`)}
 ${art}<g class="signal"><path stroke-dasharray="55 1370" stroke-width="2.5" d="M0 -228a228 228 0 1 1 -.1 0"/><circle cy="-228" r="4" fill="white"/></g><style>@media(prefers-reduced-motion:no-preference){.signal{animation:orbit 22s linear infinite}@keyframes orbit{to{transform:rotate(360deg)}}}</style></g></svg>`;
}

function purchaseOrder() {
  const stream = repeat(35, (i) => {
    const t = (i - 17) / 17;
    const y = i < 17 ? -100 + (i - 8) * 6 : 100 + (i - 26) * 6;
    return `<path d="M-540 ${t * 72} C-260 ${-t * 84} -192 ${t * 154} 0 ${t * 8} C145 ${t * 8} 225 ${y * 1.65} 540 ${y}" opacity=".68"/>`;
  });
  return `${stream}
    ${repeat(9, (i) => `<ellipse cx="${(i - 4) * 9}" rx="41" ry="${178 - Math.abs(i - 4) * 22}" opacity=".64"/>`)}
    <path d="M-325 0H0C125 0 185-110 305-110" stroke="white" stroke-width="3"/>
    <path d="M0 0H305" stroke="url(#g)" stroke-width="3" stroke-dasharray="7 9"/>
    <circle cx="305" r="9" stroke-width="3"/><circle cx="305" cy="-110" r="9" fill="white"/>
    <circle r="11" fill="white"/>`;
}
function regulatoryRoadmap() {
  const polygon = (values) =>
    values
      .map(
        (r, i) =>
          Math.round(r * Math.sin((i * Math.PI) / 3)) +
          "," +
          Math.round(-r * Math.cos((i * Math.PI) / 3)),
      )
      .join(" ");
  const profile = [170, 78, 147, 105, 180, 122];
  return `<circle r="213" stroke-dasharray="2 9" stroke-width="4"/>
    ${repeat(6, (i) => `<g transform="rotate(${60 * i})"><path d="M0 0V-198" opacity=".38"/><circle cy="-198" r="6" fill="white"/></g>`)}
    <polygon points="${polygon(profile.map(() => 198))}" stroke-width="3"/>
    ${repeat(21, (i) => `<polygon points="${polygon(profile.map((r) => (r * (i + 1)) / 21))}" opacity=".65" transform="rotate(${(20 - i) * 2.5})"/>`)}
    <polygon points="${polygon(profile)}" stroke-width="4" fill="url(#g)" fill-opacity=".17"/>
    <g transform="rotate(60)"><path d="M0-78V-198" stroke="white" stroke-width="4"/><circle cy="-78" r="10" fill="white"/><circle cy="-198" r="19" stroke="white" stroke-width="2"/></g>
    <circle r="8" fill="#fff"/>`;
}
