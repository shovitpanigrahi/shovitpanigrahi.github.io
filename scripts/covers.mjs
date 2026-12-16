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
  const document = (x, color, title, sku, icon) => `
    <g transform="translate(${x} 0)" stroke="${color}">
      <path d="M-128 172V-150H88L128-110V172Z" fill="${color}" opacity=".1"/>
      <path d="M-128 156V-164H88L128-124V156Z" fill="#0a2133" stroke-width="3"/>
      <path d="M88-164V-124H128" fill="${color}" fill-opacity=".3"/>
      <g transform="translate(0 -96)" stroke-width="5">${icon}</g>
      <text y="-30" font-size="23" fill="#ecf9ff" stroke="none">${title}</text>
      <rect x="-116" y="-10" width="232" height="50" rx="6" fill="${color}" fill-opacity=".09"/>
      <text y="23" fill="${color}" stroke="none" font-size="22">${sku}</text>
      <path d="M-94 70H94M-94 87H40" opacity=".42" stroke-width="5"/>
      ${repeat(29, (i) => `<path d="M${i * 5 - 70} 110v22" stroke-width="${1 + ((i * 7) % 4)}"/>`)}
    </g>`;
  return `<g text-anchor="middle" font-family="monospace" font-weight="bold" stroke-linejoin="round">
    ${document(-190, "#58f6c8", "ASSESSED", "ANALYTICS-STD", '<path d="M0-37L32-25V-5Q32 21 0 38Q-32 21-32-5V-25Z M-15-2L-4 10 17-13"/>')}
    ${document(190, "#69cfff", "ORDERED", "ANALYTICS-ENT-AI", '<path d="M-41-32H-29L-18 13H24L36-19H-25M-11 27h1M19 27h1" stroke-linecap="round"/><path d="M-13 27h1m30 0h1" stroke-width="11" stroke-linecap="round"/>')}
    <g stroke="#ffbd75" stroke-linecap="round">
      <path d="M0-181V181" stroke-dasharray="3 10"/>
      <circle cy="15" r="46" fill="#ffb664" opacity=".12"/>
      <circle cy="15" r="37" fill="#261f22" stroke-width="3"/>
      <path d="M-16 8H16M-16 22H16M11-5L-11 35" stroke-width="5"/>
    </g></g>`;
}
function regulatoryRoadmap() {
  return `<g stroke-linecap="round" stroke-linejoin="round">
    <g transform="translate(-193 0)" stroke-width="3">
      <rect x="-108" y="-135" width="216" height="282" rx="20" fill="#141f39"/>
      <rect x="-53" y="-155" width="106" height="42" rx="12" fill="#352f55" stroke="#dec1ff"/>
      ${repeat(
        4,
        (i) => `<g transform="translate(-66 ${i * 56 - 71})">
        <rect x="-14" y="-14" width="28" height="28" rx="6" stroke="${i === 2 ? "#ffbc77" : "#c8afff"}"/>
        ${i === 2 ? "" : '<path d="M35-6H135M35 7H101" opacity=".65" stroke-width="5"/>'}
        ${i === 2 ? '<path d="M0-7V1M0 7v.5" stroke="#ffbc77" stroke-width="4"/>' : '<path d="M-7 0L-1 6 9-7" stroke="#ddceff"/>'}
      </g>`,
      )}
    </g>
    <path id="route" d="M-231 41H-64Q-28 41-28 78V90Q-28 132 14 132H191A53 53 0 0 0 191 26H100A58 58 0 0 1 100-90H236"/>
    <use href="#route" stroke-width="24" opacity=".18"/>
    <use href="#route" stroke-width="4" stroke-dasharray="6 11" class="flow"/>
    ${[
      [20, 132],
      [244, 79],
      [42, -32],
      [236, -90],
    ]
      .map(
        ([x, y]) =>
          `<g transform="translate(${x} ${y})"><circle r="23" fill="#10243b" stroke-width="3"/><path d="M-9 0l6 7L10-7" stroke="#ebfaff" stroke-width="4"/></g>`,
      )
      .join("")}
    <path d="M236-113V-195" stroke="#e6faff" stroke-width="4"/>
    <path d="M238-195Q256-206 277-195T319-195V-144Q298-133 277-144T238-144Z" stroke="#63ecff" fill="#63ecff" fill-opacity=".5"/>
    <style>@media(prefers-reduced-motion:no-preference){.flow{animation:trace 4s linear infinite}@keyframes trace{to{stroke-dashoffset:-68}}}</style>
  </g>`;
}
