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
  const bars = (changed) =>
    repeat(5, (group) => {
      const mismatch = changed && group === 2;
      const color = ["#58f6c8", "#52e8d7", "#4adbe8", "#46c4fa", "#43abff"][
        group
      ];
      const widths = mismatch ? [11, 3, 9, 4, 3, 12] : [3, 8, 4, 9, 3, 6, 4, 8];
      return `<g transform="translate(${group * 90 - 180} 0)" stroke="${mismatch ? "#ffbc70" : color}">
      ${repeat(widths.length, (i) => `<path d="M${(i - (widths.length - 1) / 2) * (mismatch ? 14 : 10)} 17v${i % 3 === 0 ? 112 : 100}" stroke-width="${widths[(i + group) % widths.length]}"/>`)}
    </g>`;
    });
  return `<g transform="rotate(-10)">
    <g transform="scale(1 -1)" opacity=".72">${bars(false)}</g>${bars(true)}
    <path d="M-250-105v-52h52M198-157h52v52M250 105v52h-52M-198 157h-52v-52" stroke-width="3"/>
    <path d="M-302 0H-48L-25-27 0 32 25-27 48 0H302" stroke="#f3ffff" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-43 137v12h86v-12" stroke="#ffbc70" stroke-width="4"/>
    <circle cx="-302" r="6" fill="white"/><circle cx="302" r="6" fill="white"/>
  </g>`;
}
function regulatoryRoadmap() {
  return `<g transform="rotate(-20)" stroke-linejoin="round">
    ${repeat(
      2,
      (side) => `<g transform="scale(${side ? -1 : 1} 1)">
      ${repeat(18, (i) => `<path d="M-600 ${i * 12 - 102}H-180L-142 ${i * 12 - 85}" opacity="${0.18 + i * 0.031}"/>`)}
      ${repeat(12, (i) => `<path d="M${-180 - i * 26} -102v204" opacity=".32"/>`)}
      ${repeat(9, (i) => `<path d="M-600 ${102 + i * 9}H-180l38 17" opacity="${0.52 - i * 0.055}"/>`)}<path d="M-142-85V191M-142 119l-38-17H-600" stroke-width="2"/>
    </g>`,
    )}
    ${repeat(
      6,
      (i) => `<g transform="translate(${(i - 2.5) * 47} 0)">
      <path d="M-19 39v12h38V39" fill="#1c3755"/>
      <rect x="-19" y="-39" width="38" height="78" rx="3" fill="#112337" stroke-width="2"/>
      <rect x="-19" y="-39" width="38" height="78" rx="3" fill="${["#ddafff", "#cbafff", "#b5baff", "#92d2ff", "#71ddff", "#58eaff"][i]}" opacity="${0.18 + i * 0.12}"/>
    </g>`,
    )}
    <path d="M-270 0H270l-21-16m21 16-21 16" stroke="white" stroke-width="4" stroke-linecap="round"/>
    <circle cx="-270" r="7" fill="white"/>
  </g>`;
}
