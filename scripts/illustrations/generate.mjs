// Draws the site's own illustration set. Run: node scripts/illustrations/generate.mjs
// All artwork is original to Growthik Media. The red play triangle comes from the logo.
import { mkdirSync, writeFileSync } from "node:fs";

const OUT = new URL("../../public/images/illustrations/", import.meta.url);
const C = {
  red: "#d90b1c", rose: "#f8566c", blush: "#ffd9dc", pale: "#ffeeee", ink: "#252a3a", slate: "#59617a",
  mist: "#e6e8f0", paper: "#ffffff", sun: "#ffb52e", leaf: "#2f8f6b", leaf2: "#4fb58c",
};
const SKIN = { a: "#c98a63", b: "#a96a45", c: "#e0a981" };

const rect = (x, y, w, h, r, fill, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const circ = (x, y, r, fill, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
const line = (d, stroke, w = 4, extra = "") => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const g = (t, body, cls = "") => `<g transform="${t}"><g${cls ? ` class="${cls}"` : ""}>${body}</g></g>`;
const play = (x, y, s, fill = C.red) => g(`translate(${x} ${y}) scale(${s})`, `<path d="M-8-13 13-2.500q4 2.500 0 5L-8 13q-4 2-4-3v-20q0-5 4-3z" fill="${fill}"/>`);
const bars = (x, y, hs, w = 16, gap = 8, fills = [C.blush, C.rose, C.red]) => hs.map((h, i) => rect(x + i * (w + gap), y - h, w, h, 4, fills[Math.min(i, fills.length - 1)])).join("");
const text = (x, y, w, fill = C.mist, h = 7) => rect(x, y, w, h, h / 2, fill);
const shadow = (x, y, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="7" fill="${C.ink}" opacity=".1"/>`;
const blob = (v = 0) => path([
  "M70 196C52 116 116 44 214 40s200 18 214 116-44 176-186 180S88 276 70 196z",
  "M54 190C60 96 150 58 246 48s182 42 184 138-74 146-196 148S48 284 54 190z",
  "M62 214C36 130 104 66 196 60s112-34 176 12 74 142 22 204-112 58-196 58S88 298 62 214z",
][v % 3], C.pale);

const card = (x, y, w, h, body, cls = "") => g(`translate(${x} ${y})`, rect(3, 7, w, h, 14, C.ink, 'opacity=".09"') + rect(0, 0, w, h, 14, C.paper, `stroke="${C.mist}" stroke-width="2"`) + body, cls);
const browser = (x, y, w, h, body) => card(x, y, w, h,
  path(`M0 14Q0 0 14 0H${w - 14}Q${w} 0 ${w} 14V26H0z`, C.ink) + circ(15, 13, 3.6, C.red) + circ(27, 13, 3.6, C.sun) + circ(39, 13, 3.6, C.leaf2) + rect(54, 7, w - 72, 12, 6, "#40475c") + body);
const phone = (x, y, w, h, body) => g(`translate(${x} ${y})`, rect(4, 8, w, h, 20, C.ink, 'opacity=".12"') + rect(0, 0, w, h, 20, C.ink) + rect(6, 6, w - 12, h - 12, 15, C.paper) + rect(w / 2 - 15, 11, 30, 6, 3, C.ink) + body);
const bubble = (x, y, w, h, fill, body, right = false, cls = "") => g(`translate(${x} ${y})`, rect(0, 0, w, h, 13, fill) + path(right ? `M${w - 24} ${h - 3}h18l2 14z` : `M24 ${h - 3}H6l-2 14z`, fill) + body, cls);
const plant = (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`,
  line("M0 0C-2-24-3-42 0-66", C.leaf, 3) + path("M0-28C-30-30-34-50-32-62-10-60 0-46 0-28z", C.leaf2) + path("M0-42C26-44 34-60 32-76 12-74 0-60 0-42z", C.leaf) + path("M0-60C-14-72-12-88-2-98 10-86 10-72 0-60z", C.leaf2) + path("M-18-4h36l-5 32q-1 4-5 4H-8q-4 0-5-4z", C.red) + rect(-21, -8, 42, 9, 3, C.rose));
const spark = (x, y, fill = C.sun, s = 1) => g(`translate(${x} ${y}) scale(${s})`, path("M0-11Q2-2 11 0 2 2 0 11-2 2-11 0-2-2 0-11z", fill), "tw");
const heart = (x, y, s, fill = C.red) => g(`translate(${x} ${y}) scale(${s})`, path("M0 9C-16-2-11-13-5-13-2-13 0-10 0-8 0-10 2-13 5-13 11-13 16-2 0 9z", fill));
const gear = (x, y, r, fill, hole = C.pale) => g(`translate(${x} ${y})`, Array.from({ length: 8 }, (_, i) => `<rect x="${-r * 0.2}" y="${-r * 1.28}" width="${r * 0.4}" height="${r * 0.5}" rx="3" fill="${fill}" transform="rotate(${i * 45})"/>`).join("") + circ(0, 0, r, fill) + circ(0, 0, r * 0.42, hole), "sp");
const pin = (x, y, s, fill = C.red) => g(`translate(${x} ${y}) scale(${s})`, path("M0 0C-22-26-28-36-28-50a28 28 0 0 1 56 0C28-36 22-26 0 0z", fill) + circ(0, -50, 11, C.paper), "fl");

// A person: feet at (0,0), about 190 tall. Limbs are thick strokes, so any pose works.
function person(x, y, o = {}) {
  const { s = 1, flip = false, skin = SKIN.a, top = C.red, legs = C.ink, hair = "short", hairFill = "#1d1b24", armBack = "M-15-122C-28-106-30-90-22-76", armFront = "M16-122C30-106 32-90 26-76", legPaths = ["M-8-72C-10-48-11-28-12-8", "M9-72C11-48 13-28 14-8"], shoes = [[-12, 0], [14, 0]], hold = "", behind = "", dress = false } = o;
  const arm = (d) => {
    const n = d.match(/-?\d+(\.\d+)?/g).map(Number);
    return line(d, top, 15) + circ(n.at(-2), n.at(-1), 7.5, skin);
  };
  const HAIR = {
    short: [path("M-19-166C-22-190-8-198 4-196 18-195 22-184 19-168 14-172 12-178 8-181 0-176-10-177-15-177-16-173-17-170-19-166z", hairFill), ""],
    bun: [path("M-20-160C-24-188-10-197 1-197 17-197 23-184 19-164 15-168 13-175 9-180-2-174-11-175-15-176-15-170-16-164-20-160z", hairFill) , circ(-15, -195, 10, hairFill)],
    long: [path("M-19-166C-20-190-8-197 2-197 17-197 22-184 18-166 14-172 11-177 7-181-2-176-10-176-14-176-15-172-17-170-19-166z", hairFill), path("M-22-172C-26-150-29-134-25-122-12-114 14-114 24-122 27-136 24-154 20-172z", hairFill)],
    curly: [[-14, -182], [-4, -191], [8, -191], [17, -181], [-18, -172]].map(([a, b]) => circ(a, b, 9.500, hairFill)).join(""), 
  };
  const h = Array.isArray(HAIR[hair]) ? HAIR[hair] : [HAIR[hair], ""];
  return g(`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`,
    behind + h[1] + arm(armBack) +
    legPaths.map((d) => line(d, legs, 17)).join("") +
    shoes.map(([a, b]) => path(`M${a - 8} ${b - 9}h13q11 3 13 10h-26z`, C.red)).join("") +
    rect(-7, -150, 14, 22, 6, skin) +
    path(dress ? "M-21-128Q-20-138-8-138H8Q20-138 21-128L31-52Q0-42-31-52z" : "M-22-126Q-20-138-8-138H8Q20-138 22-126L20-70Q0-64-20-70z", top) +
    circ(1, -168, 18, skin) + h[0] + circ(8, -167, 1.7, C.ink) + line("M6-159Q10-156 13-160", C.ink, 1.8) +
    hold + arm(armFront));
}
// Seated person facing right, seat height at y.
const seated = (x, y, o = {}) => person(x, y + 72, { legPaths: ["M-4-72C14-74 26-74 38-72 40-52 40-34 40-10", "M2-70C20-68 34-68 50-66 54-48 56-30 57-10"], shoes: [[40, 0], [57, 0]], ...o });
const megaphone = (x, y, s = 1, r = 0) => g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, path("M-10-14 46-38Q52-40 52-33V33Q52 40 46 38L-10 14z", C.red) + rect(-34, -14, 28, 28, 7, C.ink) + path("M-26 12h14l5 26h-13z", C.slate) + `<ellipse cx="51" cy="0" rx="7" ry="37" fill="${C.rose}"/>`);
const lens = (x, y, r, rot = 40) => g(`translate(${x} ${y})`, `<g transform="rotate(${rot})">${rect(-5, r, 10, r * 1.05, 5, C.ink)}</g>` + circ(0, 0, r, "#ffffff", `fill-opacity=".72" stroke="${C.red}" stroke-width="7"`));

const S = {
  growth: ["Team growing a business step by step", blob(0) + shadow(250, 350, 180) +
    [[92, 58, C.blush], [156, 104, "#ffb3ba"], [220, 152, C.rose], [284, 206, C.red]].map(([x, h, f]) => rect(x, 350 - h, 58, h, 8, f)).join("") +
    line("M104 262 172 214 236 168 330 88", C.ink, 5, 'stroke-dasharray="2 12"') + g("translate(352 74)", circ(0, 0, 32, C.ink) + play(3, 0, 1.15, C.paper), "fl") +
    person(250, 198, { s: 0.74, top: C.ink, legs: C.slate, armFront: "M16-122C30-128 44-142 56-160", armBack: "M-15-122C-28-108-32-96-30-82", legPaths: ["M-8-72C-14-50-16-30-20-8", "M9-72C20-60 26-44 26-28"], shoes: [[-20, 0], [28, -20]] }) +
    person(122, 292, { s: 0.74, hair: "long", skin: SKIN.c, top: C.sun, dress: true, armFront: "M16-122C32-120 42-110 52-98", hold: "" }) + person(402, 350, { s: 0.9, flip: true, hair: "bun", skin: SKIN.b, top: C.leaf, armFront: "M16-122C30-116 40-122 48-136" }) +
    card(28, 92, 104, 62, text(14, 14, 44) + bars(14, 52, [10, 16, 22, 28], 12, 8), "fl2") + plant(58, 318, 0.8) + spark(300, 60) + spark(196, 100, C.rose, 0.8)],
  seo: ["Person searching for a business on Google-style results", blob(1) + shadow(250, 350, 180) +
    browser(78, 74, 262, 210, rect(20, 42, 178, 26, 13, C.paper, `stroke="${C.red}" stroke-width="3"`) + text(36, 52, 90, C.slate, 6) + [0, 1, 2].map((i) => rect(20, 84 + i * 40, 26, 26, 7, i ? C.mist : C.red) + text(56, 86 + i * 40, i ? 110 : 140, i ? C.mist : C.rose) + text(56, 100 + i * 40, i ? 150 : 170)).join("") + play(34, 97, 0.55, C.paper)) +
    lens(318, 196, 42, -42) + person(392, 350, { flip: true, top: C.red, hair: "curly", skin: SKIN.b, armFront: "M16-122C28-116 36-112 46-108" }) + pin(86, 86, 0.75) + plant(60, 318, 0.85) + spark(372, 92) + spark(210, 48, C.rose, 0.8)],
  ads: ["Person announcing an offer with a megaphone", blob(2) + shadow(250, 350, 180) +
    phone(286, 74, 126, 236, rect(16, 28, 94, 74, 9, C.blush) + play(65, 65, 1.3) + text(16, 114, 70, C.slate) + text(16, 128, 90) + rect(16, 148, 94, 24, 12, C.red) + text(40, 157, 46, C.paper, 6) + bars(22, 220, [12, 20, 28, 36], 14, 10)) +
    person(142, 350, { top: C.ink, legs: C.slate, hair: "short", armFront: "M16-122C30-124 38-130 46-138", armBack: "M-15-122C-34-116-34-100-20-94" }) + megaphone(202, 208, 0.9, -12) +
    line("M262 152 278 142M268 180 288 178M264 208 280 216", C.red, 5) + card(52, 84, 92, 50, circ(24, 25, 13, C.sun) + text(46, 16, 34, C.slate) + text(46, 29, 26), "fl2") + heart(438, 116, 1.3) + heart(420, 72, 0.8, C.rose) + plant(62, 318, 0.75) + spark(236, 82)],
  web: ["Two people building a website page", blob(0) + shadow(250, 350, 190) +
    browser(108, 58, 268, 226, rect(16, 42, 152, 84, 9, C.blush) + play(92, 84, 1.5) + text(182, 48, 70, C.ink, 9) + text(182, 66, 62) + text(182, 80, 68) + rect(182, 100, 56, 20, 10, C.red) + rect(16, 140, 72, 68, 9, C.mist) + rect(98, 140, 72, 68, 9, "#ffb3ba")) +
    g("translate(296 206)", rect(0, 0, 70, 66, 9, C.red) + line("M22 24 12 33 22 42M48 24 58 33 48 42M39 20 31 46", C.paper, 4), "fl") + person(404, 350, { flip: true, top: C.sun, hair: "bun", skin: SKIN.c, armFront: "M16-122C28-120 36-116 44-112" }) +
    person(76, 350, { top: C.ink, legs: C.slate, skin: SKIN.b, armFront: "M16-122C30-126 40-136 48-150" }) + spark(400, 66) + spark(84, 78, C.rose)],
  social: ["Friends reacting to social media posts", blob(1) + shadow(250, 350, 180) +
    phone(182, 54, 136, 264, circ(30, 40, 10, C.red) + text(46, 33, 50, C.slate) + text(46, 45, 34) + rect(16, 60, 104, 100, 10, C.blush) + circ(52, 98, 15, C.sun) + path("M16 146 52 118 76 138 96 122 120 142V150Q120 160 110 160H26Q16 160 16 150z", C.rose) + heart(28, 178, 0.75) + text(44, 174, 40) + text(16, 196, 96) + text(16, 210, 70)) +
    person(118, 350, { hair: "long", skin: SKIN.c, top: C.red, dress: true, armFront: "M16-122C28-114 36-116 44-126" }) + person(388, 350, { flip: true, top: C.ink, legs: C.slate, skin: SKIN.b, hair: "curly", armFront: "M16-122C28-114 36-116 44-126" }) +
    bubble(62, 84, 78, 42, C.red, heart(24, 22, 0.8, C.paper) + text(42, 17, 24, C.paper), true, "fl") + bubble(346, 70, 88, 42, C.ink, text(16, 14, 52, C.paper) + text(16, 25, 34, C.slate), false, "fl2") + spark(330, 44) + heart(160, 62, 0.8, C.rose)],
  analytics: ["Person explaining campaign numbers on a chart", blob(2) + shadow(250, 350, 180) +
    card(78, 66, 250, 200, text(20, 20, 84, C.ink, 9) + text(20, 38, 54) + [70, 104, 138, 172].map((y) => line(`M20 ${y}H230`, C.mist, 2)).join("") + bars(32, 172, [34, 52, 46, 74, 96], 22, 18, [C.blush, "#ffb3ba", "#ffb3ba", C.rose, C.red]) + line("M42 120 82 102 122 106 162 78 206 54", C.ink, 5) + circ(206, 54, 7, C.sun)) +
    line("M140 268 122 344M266 268 284 344", C.slate, 7) + person(388, 350, { flip: true, top: C.red, hair: "bun", skin: SKIN.a, dress: true, armFront: "M16-122C30-126 40-134 50-146" }) +
    card(330, 60, 92, 74, `<circle cx="46" cy="37" r="20" fill="none" stroke="${C.mist}" stroke-width="11"/><circle cx="46" cy="37" r="20" fill="none" stroke="${C.red}" stroke-width="11" stroke-dasharray="82 126" transform="rotate(-90 46 37)"/>`, "fl") + plant(50, 318, 0.85) + spark(60, 100)],
  brand: ["Designer creating a logo and brand colours", blob(0) + shadow(250, 350, 180) +
    line("M184 268 150 348M300 268 334 348M242 268V340", C.slate, 7) + card(140, 58, 204, 212, circ(102, 82, 48, C.pale) + play(106, 82, 2.5) + text(52, 146, 100, C.ink, 10) + [C.red, C.rose, C.sun, C.ink].map((f, i) => circ(60 + i * 28, 182, 10, f)).join("")) +
    person(398, 350, { flip: true, top: C.ink, legs: C.slate, hair: "long", skin: SKIN.c, armFront: "M16-122C28-124 38-132 46-142", hold: line("M38-134 66-158", C.sun, 6) }) + g("translate(82 178)", path("M0-44C-34-44-44-14-34 8-28 22-14 12-6 20 2 30-2 40 12 38 40 34 46-44 0-44z", C.paper, `stroke="${C.mist}" stroke-width="2"`) + circ(-18, -20, 7, C.red) + circ(2, -28, 7, C.sun) + circ(20, -14, 7, C.leaf2) + circ(-22, 0, 7, C.ink), "fl2") + plant(76, 318, 0.8) + spark(374, 78) + spark(118, 74, C.rose)],
  shop: ["Customer ordering from an online shop", blob(1) + shadow(250, 350, 180) +
    browser(88, 72, 250, 214, [0, 1, 2, 3, 4, 5].map((i) => path(`M${i * 41.700} 26h41.700v24q-20 16-41.700 0z`, i % 2 ? C.paper : C.red)).join("") + [0, 1, 2].map((i) => rect(18 + i * 74, 80, 64, 70, 9, [C.blush, "#fff1d6", C.mist][i]) + text(18 + i * 74, 160, 46, C.slate) + text(18 + i * 74, 174, 30, C.red)).join("") + g("translate(50 122)", path("M-12-16h24l6 34h-36z", C.red) + line("M-7-14C-7-28 7-28 7-14", C.ink, 3)) + play(125, 114, 1.2, C.sun) + circ(198, 114, 14, C.ink)) +
    person(394, 350, { flip: true, hair: "long", top: C.sun, dress: true, skin: SKIN.a, armFront: "M16-122C26-108 32-98 34-84", hold: "" }) + g("translate(352 288)", path("M-22-22h44l7 58h-58z", C.red) + line("M-11-20C-11-44 11-44 11-20", C.ink, 4) + play(1, 8, 0.8, C.paper)) +
    card(330, 84, 92, 44, circ(22, 22, 11, C.leaf2) + line("M17 22 21 26 28 18", C.paper, 3) + text(42, 14, 36, C.slate) + text(42, 26, 26), "fl") + plant(58, 318, 0.8) + spark(76, 92)],
  message: ["Person chatting with customers by message and email", blob(2) + shadow(250, 350, 180) +
    phone(280, 78, 122, 238, rect(14, 30, 66, 28, 10, C.mist) + rect(40, 68, 68, 28, 10, C.red) + rect(14, 106, 78, 38, 10, C.mist) + rect(52, 154, 56, 28, 10, C.red) + rect(14, 198, 94, 22, 11, C.pale) + play(96, 209, 0.55)) +
    person(142, 350, { top: C.red, hair: "curly", skin: SKIN.b, armFront: "M16-122C32-108 36-102 38-104", hold: rect(32, -124, 17, 30, 4, C.ink) }) +
    bubble(56, 78, 104, 50, C.ink, text(16, 14, 70, C.paper) + text(16, 28, 44, C.slate), true, "fl") + g("translate(210 106)", rect(0, 0, 82, 56, 9, C.paper, `stroke="${C.red}" stroke-width="4"`) + line("M4 6 41 34 78 6", C.red, 4), "fl2") + bubble(388, 58, 56, 38, C.sun, [0, 1, 2].map((i) => circ(16 + i * 12, 19, 3.500, C.ink)).join("")) + plant(62, 318, 0.75) + spark(190, 74, C.rose)],
  care: ["Engineer keeping a website healthy", blob(0) + shadow(250, 350, 180) +
    browser(82, 80, 250, 200, g("translate(78 112)", path("M0-46 38-32V0C38 26 20 40 0 48-20 40-38 26-38 0V-32z", C.red) + line("M-16 0-4 13 18-13", C.paper, 7)) + text(140, 58, 84, C.ink, 9) + [0, 1, 2].map((i) => circ(147, 90 + i * 28, 7, C.leaf2) + text(162, 87 + i * 28, 64)).join("")) +
    gear(354, 104, 26, C.ink) + gear(394, 142, 17, C.rose) + person(386, 350, { flip: true, top: C.sun, legs: C.slate, skin: SKIN.a, armFront: "M16-122C32-116 42-110 54-112", hold: g("translate(58 -114) rotate(-50)", rect(-4, -4, 8, 42, 4, C.ink) + path("M-12-20A14 14 0 1 0 12-20L5-14V-5H-5V-14z", C.ink)) }) + plant(56, 318, 0.85) + spark(78, 84)],
  local: ["Person finding a local business on a map of Pune", blob(1) + shadow(250, 350, 180) +
    card(76, 82, 268, 198, `<clipPath id="m"><rect width="268" height="198" rx="14"/></clipPath><g clip-path="url(#m)">` + rect(0, 0, 268, 198, 0, "#f3f5fa") + rect(18, 18, 60, 46, 6, "#cfeadd") + rect(180, 118, 70, 62, 6, "#cfeadd") + line("M-6 92C60 74 92 124 150 98S230 60 276 70", "#c3daf4", 18) + line("M92-6 104 204M-6 150 274 134M186-6 172 204", C.paper, 11) + line("M104 178 100 136 178 131 183 66", C.red, 5, 'stroke-dasharray="1 11"') + "</g>") +
    pin(260, 148, 1.15) + pin(180, 256, 0.6, C.ink) + pin(118, 160, 0.55, C.sun) + person(398, 350, { flip: true, top: C.ink, legs: C.slate, hair: "bun", skin: SKIN.c, armFront: "M16-122C30-124 42-132 52-142" }) + card(296, 58, 116, 48, circ(24, 24, 12, C.red) + play(25, 24, 0.5, C.paper) + text(46, 15, 52, C.ink) + [0, 1, 2, 3].map((i) => circ(50 + i * 11, 32, 3.500, C.sun)).join(""), "fl2") + plant(54, 318, 0.75)],
  video: ["Creator recording a video", blob(2) + shadow(250, 350, 180) +
    browser(72, 70, 252, 186, rect(16, 42, 220, 108, 9, C.ink) + circ(126, 96, 29, C.red) + play(129, 96, 1.2, C.paper) + rect(16, 162, 220, 7, 3.500, C.mist) + rect(16, 162, 92, 7, 3.500, C.red) + circ(108, 165.500, 7, C.red)) +
    line("M354 246 330 346M354 246 354 346M354 246 380 346", C.slate, 6) + g("translate(352 226)", rect(-32, -22, 58, 42, 9, C.ink) + circ(-4, 0, 13, C.rose) + circ(-4, 0, 6, C.paper) + path("M26-10 44-20V20L26 10z", C.slate)) + person(424, 350, { flip: true, s: 0.98, top: C.red, hair: "short", skin: SKIN.b, armFront: "M16-122C26-114 32-114 40-118" }) +
    person(148, 350, { s: 0.6, hair: "long", skin: SKIN.c, top: C.sun, dress: true, armFront: "M16-122C32-128 40-138 44-150" }) + spark(344, 92) + spark(56, 116, C.rose) + plant(56, 318, 0.7)],
  contact: ["Growthik team member taking a client call at a desk", blob(0) + shadow(250, 350, 190) +
    rect(176, 236, 212, 12, 6, C.ink) + line("M196 246V346M368 246V346", C.ink, 8) + g("translate(286 232)", path("M-8 0 6-62H88L74 0z", C.slate) + play(42, -31, 0.9, C.paper) + rect(-34, -2, 114, 7, 3.500, C.mist)) + rect(120, 262, 66, 14, 7, C.red) + line("M150 274V346M126 346H176", C.slate, 7) +
    seated(150, 262, { top: C.red, hair: "bun", skin: SKIN.a, armFront: "M16-122C32-104 48-100 70-104", armBack: "M-15-122C-30-130-24-146-12-156" }) + bubble(196, 74, 112, 52, C.ink, text(16, 15, 76, C.paper) + text(16, 30, 48, C.slate), false, "fl") + g("translate(338 96)", circ(26, 26, 26, C.red) + line("M17 18C18 28 25 35 35 36", C.paper, 7), "fl2") + plant(418, 318, 0.95) + spark(100, 92)],
  reading: ["Person reading a marketing guide", blob(1) + shadow(250, 350, 180) +
    [[C.ink, 0, 300], [C.sun, 8, 276], [C.red, -6, 252]].map(([f, d, y]) => rect(142 + d, y, 172, 24, 6, f) + rect(152 + d, y + 7, 152, 10, 3, C.paper)).join("") + rect(148, 324, 166, 22, 6, C.leaf) +
    seated(212, 252, { top: C.ink, legs: C.slate, hair: "curly", skin: SKIN.a, armFront: "M16-122C30-108 40-104 50-108", armBack: "M-15-122C-14-104 14-98 40-104", hold: g("translate(52 -116)", path("M0 12C-10 2-24 2-32 6V-30C-24-34-10-34 0-24 10-34 24-34 32-30V6C24 2 10 2 0 12z", C.red) + line("M0-24V11", C.paper, 2.500)) }) +
    card(60, 82, 108, 68, rect(14, 14, 28, 40, 6, C.blush) + play(28, 34, 0.7) + text(52, 18, 42, C.slate) + text(52, 32, 36) + text(52, 44, 24), "fl") + bubble(340, 88, 74, 44, C.sun, text(14, 13, 44, C.ink) + text(14, 25, 28, C.ink), false, "fl2") + plant(406, 318, 1) + spark(302, 74) + spark(108, 200, C.rose)],
  policy: ["Clear policy document with a safety shield", blob(2) + shadow(250, 350, 170) +
    card(140, 52, 176, 246, text(24, 28, 84, C.ink, 10) + [0, 1, 2, 3].map((i) => circ(32, 68 + i * 38, 9, i < 3 ? C.red : C.mist) + (i < 3 ? line(`M28 ${68 + i * 38}l3 3 5-6`, C.paper, 2.500) : "") + text(52, 60 + i * 38, 98) + text(52, 73 + i * 38, 66)).join("") + line("M24 220C40 204 48 232 62 216S84 222 96 214", C.ink, 3)) +
    g("translate(330 220)", path("M0-50 42-34V2C42 32 22 46 0 56-22 46-42 32-42 2V-34z", C.red) + line("M-17 2-4 16 19-13", C.paper, 8), "fl") + person(96, 350, { top: C.ink, legs: C.slate, hair: "long", skin: SKIN.c, armFront: "M16-122C30-120 42-126 52-134" }) + plant(410, 318, 0.9) + spark(344, 84)],
  lost: ["Person looking for a missing page", blob(0) + shadow(250, 350, 170) +
    `<text x="238" y="206" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="150" fill="${C.red}">4<tspan fill="${C.ink}" dx="96">4</tspan></text>` + browser(182, 98, 116, 110, circ(42, 62, 5, C.ink) + circ(76, 62, 5, C.ink) + line("M42 90Q59 76 76 90", C.ink, 5)) + person(150, 350, { s: 0.72, top: C.sun, skin: SKIN.b, armFront: "M16-122C32-126 42-132 52-134" }) + lens(202, 246, 21, -40) + plant(356, 318, 0.9) + spark(100, 84) + spark(384, 82, C.rose)],
  team: ["Growthik team planning work together", blob(1) + shadow(250, 350, 190) +
    card(162, 52, 176, 122, text(18, 18, 72, C.ink, 9) + [C.red, C.sun, C.leaf2].map((f, i) => rect(18 + i * 50, 42, 40, 34, 7, f)).join("") + play(39, 59, 0.75, C.paper) + text(18, 90, 110) + text(18, 104, 74)) +
    person(108, 350, { top: C.red, skin: SKIN.b, hair: "short", armFront: "M16-122C32-128 44-142 52-160" }) + person(250, 350, { top: C.sun, skin: SKIN.c, hair: "long", dress: true, armFront: "M16-122C30-112 26-100 8-96", armBack: "M-15-122C-30-112-22-100-4-96", hold: rect(-16, -112, 34, 26, 4, C.ink) }) + person(392, 350, { flip: true, top: C.ink, legs: C.slate, skin: SKIN.a, hair: "bun", armFront: "M16-122C32-128 44-142 52-160" }) + bubble(56, 86, 62, 40, C.ink, [0, 1, 2].map((i) => circ(18 + i * 13, 20, 4, C.paper)).join(""), true, "fl") + g("translate(404 104)", circ(0, 0, 25, C.red) + play(2, 0, 0.95, C.paper), "fl2") + spark(362, 60)],
  code: ["Developer building an app", blob(2) + shadow(250, 350, 190) +
    rect(168, 238, 226, 12, 6, C.ink) + line("M188 248V346M374 248V346", C.ink, 8) + g("translate(232 126)", rect(0, 0, 146, 96, 9, C.ink) + [[14, 60, C.rose], [26, 80, C.paper], [38, 46, C.sun], [26, 64, C.leaf2], [14, 34, C.rose]].map(([x, w, f], i) => text(x, 16 + i * 14, w, f, 6)).join("") + path("M58 96h30l5 16H53z", C.slate)) + rect(114, 262, 66, 14, 7, C.red) + line("M144 274V346M120 346H170", C.slate, 7) +
    seated(144, 262, { top: C.sun, skin: SKIN.b, hair: "short", armFront: "M16-122C32-104 44-98 62-100", armBack: "M-15-122C-10-100 20-92 50-96" }) + phone(376, 68, 66, 122, rect(13, 24, 40, 36, 7, C.blush) + play(34, 42, 0.8) + text(13, 70, 40, C.slate) + text(13, 82, 28) + rect(13, 96, 40, 12, 6, C.red)) + card(62, 78, 96, 56, line("M30 18 18 28 30 38M66 18 78 28 66 38M54 14 42 42", C.red, 5), "fl") + plant(424, 318, 0.7) + spark(202, 84)],
};

const CSS = "<style>.fl{animation:f 5s ease-in-out infinite}.fl2{animation:f 6s ease-in-out -2.5s infinite}.tw{animation:t 3.6s ease-in-out infinite}.sp{animation:s 18s linear infinite}@keyframes f{50%{transform:translateY(-8px)}}@keyframes t{50%{transform:scale(.55);opacity:.55}}@keyframes s{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>";
mkdirSync(OUT, { recursive: true });
for (const [name, [title, body]] of Object.entries(S)) {
  writeFileSync(new URL(`${name}.svg`, OUT), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 24 440 340" width="440" height="340"><title>${title}</title>${CSS}${body}</svg>\n`);
}
console.log(Object.keys(S).length, "illustrations written");
