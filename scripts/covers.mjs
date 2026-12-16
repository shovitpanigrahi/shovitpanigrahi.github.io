const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
export function cover(slug) {
  const kind =
    slug === "the-expiry-date-of-trust"
      ? 0
      : slug === "one-model-five-risks"
        ? 1
        : slug === "security-and-innovation"
          ? 2
          : slug === "cloud-recovery-responsibility"
            ? 3
            : slug === "the-disaster-after-disaster-recovery"
              ? 4
              : slug === "purchase-order-assurance"
                ? 5
                : slug === "regulatory-gap-assessment"
                  ? 6
                  : slug.length % 3;
  const [a, b] = [
    ["#4effbc", "#09c8fc"],
    ["#8bbcff", "#be8aff"],
    ["#ffb261", "#ff7671"],
    ["#74e6ff", "#518cff"],
    ["#ffdd83", "#ff8467"],
    ["#58f6c8", "#43abff"],
    ["#e1afff", "#61d5ff"],
  ][kind];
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
  ][kind]();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><defs>
 <radialGradient id="bg"><stop stop-color="${b}" stop-opacity=".23"/><stop offset="1" stop-color="#05111e" stop-opacity="0"/></radialGradient>
 <linearGradient id="g" gradientUnits="userSpaceOnUse" x1="-155" y1="-160" x2="170" y2="150"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
 <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="1" fill="${a}" opacity=".25"/></pattern></defs>
 <path fill="#071421" d="M0 0h960v540H0z"/><path fill="url(#dots)" d="M0 0h960v540H0z"/><path fill="url(#bg)" d="M0 0h960v540H0z"/>
 <g transform="translate(480 270)" stroke="url(#g)" stroke-width="1.4" fill="none">
 <circle r="300" opacity=".22"/><circle r="395" opacity=".12"/><path opacity=".3" d="M-480 0H480M0 -270V270"/>
 ${repeat(4, (i) => `<path transform="scale(${i % 2 ? 1 : -1} ${i > 1 ? 1 : -1})" d="M395 201h22m-11 -11v22"/>`)}
 ${art}<g class="signal"><path stroke-dasharray="55 1370" stroke-width="2.5" d="M0 -228a228 228 0 1 1 -.1 0"/><circle cy="-228" r="4" fill="white"/></g></g><style>@media(prefers-reduced-motion:no-preference){.signal{animation:orbit 22s linear infinite}@keyframes orbit{to{transform:rotate(360deg)}}}</style></svg>`;
}

function purchaseOrder() {
  const sphere = (
    x,
    colour,
    angle,
  ) => `<g transform="translate(${x} 0)" stroke="${colour}">
    <circle r="154" stroke-width="2.6"/>
    <g transform="rotate(${angle})"><use href="#mesh" class="${x < 0 ? "left" : "right"}"/></g>
    <circle r="6" fill="white"/>
  </g>`;
  return `<defs>
    <g id="mesh" opacity=".74">
      ${repeat(18, (i) => `<ellipse rx="${(154 * Math.sin(((i + 1) * Math.PI) / 38)).toFixed(1)}" ry="154"/>`)}
      ${repeat(15, (i) => `<path d="M-154 0H154" opacity=".44" transform="rotate(${12 * i})"/>`)}
    </g>
    <clipPath id="lens"><circle cx="92" r="154"/></clipPath>
  </defs>
  <g transform="rotate(-16)">
    ${sphere(-92, "#39f5b9", 29)}${sphere(92, "#36cfff", -29)}
    <g clip-path="url(#lens)"><circle cx="-92" r="154" fill="#feac42" fill-opacity=".3"/></g>
    <path d="M0-123.5A154 154 0 0 1 0 123.5A154 154 0 0 1 0-123.5Z" stroke="#ffc479" stroke-width="3"/>
    ${repeat(2, (i) => `<circle cy="${i ? 123.5 : -123.5}" r="7" fill="white" stroke="#ffc479"/>`)}
  </g>
  <style>@media(prefers-reduced-motion:no-preference){.left,.right{animation:orbit 60s linear infinite}.right{animation-direction:reverse}}</style>`;
}
function regulatoryRoadmap() {
  return `<g transform="rotate(-42)">
    ${repeat(6, (i) => {
      const r = 48 + i * 29,
        angle = [-108, 74, -64, 125, -144, 45][i];
      const color = [
        "#e6bcff",
        "#cf97ff",
        "#b384ff",
        "#8d94ff",
        "#69baff",
        "#51deff",
      ][i];
      return `<g stroke="${color}">
        <circle r="${r}" opacity=".2"/>
        <g class="band" style="--angle:${angle}deg" transform="rotate(${angle})">
          <g transform="rotate(13)">
            <circle r="${r}" pathLength="360" stroke-dasharray="334 26" stroke-width="5"/>
            <circle r="${r + 7}" pathLength="360" stroke-dasharray="334 26" opacity=".65"/>
            <circle cx="${r}" r="4.6" fill="white"/>
          </g>
        </g></g>`;
    })}
    <path d="M0 0H221" stroke="#aabaff" stroke-width="14" opacity=".2"/>
    <path d="M0 0H221" stroke="white" stroke-width="3"/>
    <circle r="13" fill="#e8cbff"/><circle cx="221" r="8" fill="white"/>
  </g>
  <style>@media(prefers-reduced-motion:no-preference){.band{animation:align 16s ease-in-out infinite}@keyframes align{0%,100%{transform:rotate(var(--angle))}45%,55%{transform:rotate(0deg)}}}</style>`;
}
