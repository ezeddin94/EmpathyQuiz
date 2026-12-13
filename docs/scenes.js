// Scene illustrations for the Empathy Quiz.
// Every picture is drawn as SVG from a few parameters, so there are no image files
// and no copyright questions. `pain` (0..1) controls the facial expression.

export const SCENES = [
  { id: "bee-sting",    title: "Bee sting",          pain: 0.45, prop: "bee",         skin: "#C68642", hair: "short", hairColor: "#2B1B10", shirt: "#4F7CAC", bg: ["#FFF4D6", "#FFE3A3"] },
  { id: "sunny-day",    title: "Sunny afternoon",    pain: 0.00, prop: "sun",         skin: "#F1C27D", hair: "long",  hairColor: "#8D5524", shirt: "#E07A5F", bg: ["#E3F2FD", "#BBDEFB"] },
  { id: "sprain",       title: "Sprained ankle",     pain: 0.70, prop: "crutch",      skin: "#8D5524", hair: "bun",   hairColor: "#1B1B1B", shirt: "#81B29A", bg: ["#F1F8E9", "#DCEDC8"] },
  { id: "scratch",      title: "Small scratch",      pain: 0.18, prop: "bandaid",     skin: "#FFDBAC", hair: "short", hairColor: "#C9A227", shirt: "#3D405B", bg: ["#FCE4EC", "#F8BBD0"] },
  { id: "headache",     title: "Headache",           pain: 0.55, prop: "headache",    skin: "#E0AC69", hair: "bald",  hairColor: "#000000", shirt: "#6D597A", bg: ["#EDE7F6", "#D1C4E9"] },
  { id: "coffee",       title: "Coffee break",       pain: 0.05, prop: "coffee",      skin: "#5C3A21", hair: "curly", hairColor: "#141414", shirt: "#F2CC8F", bg: ["#FFF8E1", "#FFECB3"] },
  { id: "broken-arm",   title: "Broken arm",         pain: 0.82, prop: "sling",       skin: "#F1C27D", hair: "short", hairColor: "#5A3825", shirt: "#457B9D", bg: ["#E0F7FA", "#B2EBF2"] },
  { id: "fever",        title: "Fever",              pain: 0.50, prop: "thermometer", skin: "#FFDBAC", hair: "long",  hairColor: "#1B1B1B", shirt: "#E9C46A", bg: ["#FBE9E7", "#FFCCBC"] },
  { id: "bumped-head",  title: "Bumped head",        pain: 0.65, prop: "icepack",     skin: "#C68642", hair: "curly", hairColor: "#3B2314", shirt: "#2A9D8F", bg: ["#E8F5E9", "#C8E6C9"] },
  { id: "toothache",    title: "Toothache",          pain: 0.60, prop: "toothache",   skin: "#E0AC69", hair: "bun",   hairColor: "#6B4423", shirt: "#B5838D", bg: ["#F3E5F5", "#E1BEE7"] },
  { id: "stomach",      title: "Stomach cramps",     pain: 0.75, prop: "stomach",     skin: "#8D5524", hair: "short", hairColor: "#0F0F0F", shirt: "#F4A261", bg: ["#FFFDE7", "#FFF59D"] },
  { id: "severe",       title: "Severe pain",        pain: 0.95, prop: "none",        skin: "#FFDBAC", hair: "long",  hairColor: "#A0522D", shirt: "#264653", bg: ["#ECEFF1", "#CFD8DC"] },
];

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

let renderCount = 0;

/** Returns a complete <svg> string for one scene. */
export function drawScene(scene) {
  const p = scene.pain;
  const gid = `bg-${scene.id}-${++renderCount}`; // unique, the same scene can appear twice on a page
  return `
<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a person">
  <defs>
    <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${scene.bg[0]}"/><stop offset="1" stop-color="${scene.bg[1]}"/>
    </linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#${gid})"/>
  ${background(scene)}
  ${body(scene)}
  ${hairBack(scene)}
  <circle cx="200" cy="138" r="68" fill="${scene.skin}"/>
  ${ears(scene)}
  ${hairFront(scene)}
  ${face(p, scene)}
  ${prop(scene, p)}
</svg>`;
}

// ─── Parts

function background(s) {
  if (s.prop === "sun") {
    return `<circle cx="340" cy="55" r="28" fill="#FFD54F"/>` +
      [...Array(8)].map((_, i) => {
        const a = (i * Math.PI) / 4;
        return `<line x1="${340 + 36 * Math.cos(a)}" y1="${55 + 36 * Math.sin(a)}" x2="${340 + 48 * Math.cos(a)}" y2="${55 + 48 * Math.sin(a)}" stroke="#FFD54F" stroke-width="5" stroke-linecap="round"/>`;
      }).join("");
  }
  return `<circle cx="60" cy="60" r="34" fill="#ffffff" opacity=".35"/><circle cx="345" cy="240" r="46" fill="#ffffff" opacity=".25"/>`;
}

function body(s) {
  const shoulders = `<path d="M70 300 C 80 225, 140 205, 200 205 C 260 205, 320 225, 330 300 Z" fill="${s.shirt}"/>`;
  const neck = `<rect x="182" y="190" width="36" height="28" rx="10" fill="${s.skin}"/>`;
  return neck + shoulders;
}

function ears(s) {
  return `<ellipse cx="132" cy="142" rx="10" ry="15" fill="${s.skin}"/><ellipse cx="268" cy="142" rx="10" ry="15" fill="${s.skin}"/>`;
}

function hairBack(s) {
  if (s.hair === "long") return `<path d="M128 120 C 120 210, 135 250, 160 255 L 240 255 C 265 250, 280 210, 272 120 Z" fill="${s.hairColor}"/>`;
  if (s.hair === "bun") return `<circle cx="200" cy="64" r="26" fill="${s.hairColor}"/>`;
  return "";
}

function hairFront(s) {
  const c = s.hairColor;
  switch (s.hair) {
    case "short":
      return `<path d="M132 128 C 128 78, 170 62, 200 64 C 236 62, 274 80, 268 128 C 252 104, 228 96, 200 98 C 170 96, 146 106, 132 128 Z" fill="${c}"/>`;
    case "long":
      return `<path d="M130 135 C 124 78, 168 58, 200 60 C 236 58, 278 80, 270 135 C 258 100, 236 88, 214 92 C 200 102, 168 100, 130 135 Z" fill="${c}"/>`;
    case "bun":
      return `<path d="M134 122 C 136 84, 170 70, 200 70 C 232 70, 266 86, 266 122 C 250 100, 226 92, 200 92 C 174 92, 150 100, 134 122 Z" fill="${c}"/>`;
    case "curly":
      return [...Array(9)].map((_, i) => {
        const a = Math.PI + (i * Math.PI) / 8;
        return `<circle cx="${200 + 64 * Math.cos(a)}" cy="${128 + 58 * Math.sin(a)}" r="20" fill="${c}"/>`;
      }).join("") + `<circle cx="200" cy="76" r="28" fill="${c}"/>`;
    default:
      return ""; // bald
  }
}

function face(p, s) {
  const parts = [];
  const ink = "#2D2A32";

  // Cheeks: rosy when relaxed, flushed with fever
  if (p < 0.2) parts.push(`<circle cx="160" cy="165" r="11" fill="#FF8A80" opacity=".35"/><circle cx="240" cy="165" r="11" fill="#FF8A80" opacity=".35"/>`);
  if (s.prop === "thermometer") parts.push(`<ellipse cx="200" cy="150" rx="60" ry="40" fill="#FF5252" opacity=".18"/>`);

  // Eyebrows: inner ends rise and pull together with pain
  const lift = lerp(0, 14, p), pull = lerp(0, 6, p);
  parts.push(`<path d="M150 ${114 + lift * 0.2} Q 165 ${108 - lift * 0.2} ${183 - pull} ${112 - lift}" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`);
  parts.push(`<path d="M250 ${114 + lift * 0.2} Q 235 ${108 - lift * 0.2} ${217 + pull} ${112 - lift}" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`);

  // Eyes: open → narrowed → squeezed shut
  if (p < 0.6) {
    const ry = lerp(8, 4, clamp(p / 0.6));
    parts.push(`<ellipse cx="170" cy="136" rx="7" ry="${ry}" fill="${ink}"/><ellipse cx="230" cy="136" rx="7" ry="${ry}" fill="${ink}"/>`);
    if (p < 0.3) parts.push(`<circle cx="172" cy="133" r="2" fill="#fff"/><circle cx="232" cy="133" r="2" fill="#fff"/>`);
  } else {
    parts.push(`<path d="M160 130 L 178 136 L 160 142" stroke="${ink}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
    parts.push(`<path d="M240 130 L 222 136 L 240 142" stroke="${ink}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
  }

  // Nose
  parts.push(`<path d="M200 142 Q 195 158 203 160" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>`);

  // Mouth: smile → flat → frown → open grimace
  if (p < 0.7) {
    const curve = lerp(18, -14, clamp(p / 0.7));          // positive = smile
    const width = lerp(26, 20, clamp(p / 0.7));
    parts.push(`<path d="M${200 - width} 178 Q 200 ${178 + curve} ${200 + width} 178" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`);
  } else {
    const h = lerp(10, 22, clamp((p - 0.7) / 0.3));
    parts.push(`<rect x="176" y="${172}" width="48" height="${h}" rx="${h / 2}" fill="${ink}"/>`);
    parts.push(`<rect x="182" y="${174}" width="36" height="5" rx="2" fill="#fff"/>`);
  }

  // Sweat drop and strain lines
  if (p >= 0.45) parts.push(`<path d="M262 98 Q 270 112 262 118 Q 254 112 262 98 Z" fill="#4FC3F7"/>`);
  if (p >= 0.6) parts.push(`<path d="M110 92 l -14 -8 M106 110 l -16 0 M290 92 l 14 -8 M294 110 l 16 0" stroke="${ink}" stroke-width="4" stroke-linecap="round" opacity=".55"/>`);

  // Tears
  if (p >= 0.78) parts.push(`<path d="M164 146 Q 158 162 164 170 Q 171 162 164 146 Z M236 146 Q 230 162 236 170 Q 243 162 236 146 Z" fill="#4FC3F7"/>`);

  return parts.join("");
}

function prop(s, p) {
  switch (s.prop) {
    case "coffee":
      return `<g transform="translate(285 205)"><rect width="46" height="52" rx="8" fill="#fff" stroke="#6D4C41" stroke-width="4"/><path d="M46 14 q 18 0 18 14 q 0 14 -18 14" stroke="#6D4C41" stroke-width="4" fill="none"/><path d="M12 -8 q 6 -10 0 -20 M26 -8 q 6 -10 0 -20" stroke="#BCAAA4" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
    case "bandaid":
      return `<g transform="translate(236 160) rotate(-25)"><rect x="-22" y="-8" width="44" height="16" rx="8" fill="#FFCC80"/><rect x="-7" y="-8" width="14" height="16" fill="#FFB74D"/></g>`;
    case "bee":
      return `<circle cx="203" cy="156" r="7" fill="#FF5252" opacity=".6"/>` +
        `<g transform="translate(300 92)"><ellipse rx="16" ry="11" fill="#FFCA28"/><path d="M-6 -10 v20 M4 -10 v20" stroke="#212121" stroke-width="4"/><ellipse cx="-4" cy="-14" rx="9" ry="6" fill="#E3F2FD" opacity=".9"/><ellipse cx="7" cy="-15" rx="9" ry="6" fill="#E3F2FD" opacity=".9"/><path d="M16 0 l 7 0" stroke="#212121" stroke-width="3"/></g>` +
        `<path d="M284 100 q -14 10 -20 22" stroke="#9E9E9E" stroke-width="2" stroke-dasharray="4 5" fill="none"/>`;
    case "headache":
      return `<path d="M118 70 l 10 10 l -8 6 l 12 12 M282 70 l -10 10 l 8 6 l -12 12" stroke="#E53935" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<g fill="${s.skin}"><ellipse cx="118" cy="132" rx="20" ry="26"/><rect x="100" y="150" width="30" height="80" rx="14"/></g>`;
    case "thermometer":
      return `<g transform="translate(226 186) rotate(-20)"><rect x="0" y="-5" width="70" height="10" rx="5" fill="#ECEFF1" stroke="#90A4AE" stroke-width="2"/><rect x="2" y="-2" width="40" height="4" fill="#E53935"/><circle cx="2" cy="0" r="6" fill="#E53935"/></g>`;
    case "icepack":
      return `<g transform="translate(200 72)"><path d="M-48 0 C -40 -28, 40 -28, 48 0 C 30 10, -30 10, -48 0 Z" fill="#81D4FA" stroke="#29B6F6" stroke-width="3"/><path d="M-20 -6 l 8 -6 M4 -10 l 8 -6 M22 -4 l 8 -6" stroke="#E1F5FE" stroke-width="3" stroke-linecap="round"/></g>` +
        star(298, 70, 10) + star(320, 104, 7) + star(104, 76, 8);
    case "toothache":
      return `<ellipse cx="246" cy="170" rx="20" ry="16" fill="#E57373" opacity=".35"/>` +
        `<path d="M140 150 C 150 215, 250 215, 260 150" stroke="#FAFAFA" stroke-width="16" fill="none" stroke-linecap="round" opacity=".95"/>` +
        `<path d="M200 60 l -10 -14 M200 60 l 10 -14" stroke="#FAFAFA" stroke-width="12" stroke-linecap="round"/>`;
    case "crutch":
      return `<g transform="translate(318 150) rotate(8)"><rect x="-4" y="0" width="8" height="150" rx="4" fill="#90A4AE"/><rect x="-18" y="-6" width="36" height="12" rx="6" fill="#607D8B"/><rect x="-12" y="60" width="24" height="8" rx="4" fill="#607D8B"/></g>`;
    case "sling":
      return `<path d="M140 220 L 262 300 L 300 300 L 180 210 Z" fill="#ECEFF1" opacity=".95"/><path d="M150 230 C 170 280, 250 290, 280 270" stroke="#B0BEC5" stroke-width="4" fill="none"/>`;
    case "stomach":
      return `<path d="M200 262 m -18 0 a 18 18 0 1 0 36 0 a 12 12 0 1 0 -24 0 a 6 6 0 1 0 12 0" stroke="#C62828" stroke-width="4" fill="none" opacity=".7"/>` +
        `<g fill="${s.skin}"><ellipse cx="170" cy="268" rx="26" ry="14"/><ellipse cx="232" cy="268" rx="26" ry="14"/></g>`;
    default:
      return "";
  }
}

function star(x, y, r) {
  const pts = [...Array(10)].map((_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.45;
    return `${x + rr * Math.cos(a)},${y + rr * Math.sin(a)}`;
  }).join(" ");
  return `<polygon points="${pts}" fill="#FFD54F"/>`;
}
