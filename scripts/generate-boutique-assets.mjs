/**
 * Makes the boutique PDF and share image from lib/data/nicheLanding.ts.
 * Run after changing that file: node scripts/generate-boutique-assets.mjs
 * Uses the Chrome installed on this computer. Set CHROME_PATH if it is elsewhere.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { registerHooks } from "node:module";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const root = process.cwd();
registerHooks({
  resolve(specifier, context, next) {
    if (!specifier.startsWith("@/")) return next(specifier, context);
    return next(pathToFileURL(path.join(root, `${specifier.slice(2)}.ts`)).href, context);
  },
});
const { boutiqueLanding: page, nicheWhatsAppUrl } = await import("../lib/data/nicheLanding.ts");
const { CONTACT_INFO } = await import("../constants/contact.ts");

const chrome =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const esc = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const logo = pathToFileURL(path.join(root, "app/assets/images/brand/logos/BlackLogo.png")).href;
const logoWhite = pathToFileURL(path.join(root, "app/assets/images/brand/logos/WhiteLogo.png")).href;
const whatsapp = esc(nicheWhatsAppUrl(page));
const pageUrl = `${CONTACT_INFO.website}${page.path}`;
const covers = page.reels.items;
const work = fs.mkdtempSync(path.join(os.tmpdir(), "boutique-"));
// Chrome keeps JPEG as it is inside a PDF, but stores WebP several times larger.
for (const [index, { image }] of covers.entries()) {
  await sharp(path.join(root, "public", image)).jpeg({ quality: 88 }).toFile(path.join(work, `${index}.jpg`));
}
const cover = (index, extra = "") =>
  `<img src="${pathToFileURL(path.join(work, `${index}.jpg`)).href}" alt="${esc(covers[index].alt)}" ${extra}>`;
const phones = page.hero.covers
  .map((index, place) => cover(index, `class="phone ${place === 1 ? "main" : ""}"`))
  .join("");

const base = `<meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700..800&family=Inter:wght@400..700&display=block">
<style>
*{box-sizing:border-box;margin:0;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Inter,sans-serif;color:#111827;background:#fff}
h1,h2{text-wrap:balance} h1,h2,.num{font-family:"Bricolage Grotesque",sans-serif;letter-spacing:-.025em;line-height:1.05;font-weight:800}
a{color:inherit} img{display:block;object-fit:cover}
.phones{display:flex;align-items:center;justify-content:center}
.phone{aspect-ratio:9/16;border:7px solid #111;border-radius:38px}
.phone.main{position:relative;z-index:1}
</style>`;

const pdfHtml = `<!doctype html><html lang="en"><head><title>${esc(page.seo.title)}</title>${base}<style>
@page{size:1080px 1350px;margin:0}
section{width:1080px;height:1350px;padding:72px;overflow:hidden;break-after:page;display:flex;flex-direction:column}
section:last-child{break-after:auto}
h1{font-size:104px} h2{font-size:62px} p,li,dt{font-size:38px;line-height:1.4}
.soft{color:#4b5563} .logo{height:66px;width:auto;align-self:flex-start}
.phone{width:300px;margin:0 -16px}.phone.main{width:372px}
.reels{display:grid;grid-template-columns:repeat(3,1fr);gap:26px 36px;margin-top:30px}
.reels a{text-decoration:none;display:block}
.reels img{width:244px;height:434px;border-radius:20px}
.reels b{display:block;font-size:28px;line-height:1.2;margin-top:12px;height:68px}
.tap{color:#d90b1c;font-size:28px;font-weight:700;text-decoration:underline;text-underline-offset:5px}
.num{font-size:150px}
.work{display:grid;gap:22px;margin:30px 0 46px;list-style:none}
.work li{display:grid;grid-template-columns:150px 1fr;gap:30px;align-items:center;font-size:33px;line-height:1.3;color:#4b5563}
.work img{width:150px;height:150px;border-radius:18px}.work b{display:block;color:#111827;font-size:38px}
.steps{list-style:none;display:grid;gap:20px;margin-top:26px}
.steps li{display:grid;grid-template-columns:56px 1fr;align-items:baseline;font-size:35px;line-height:1.3}
.steps .n{font-size:50px;color:#d90b1c}
.end{background:#111827;color:#fff;box-shadow:0 0 0 4px #111827}
.button{display:flex;align-items:center;justify-content:center;background:#d90b1c;color:#fff;border-radius:99px;height:136px;font-size:46px;font-weight:700;text-decoration:none}
.rows{display:grid;gap:34px;margin-top:64px}.rows span{display:block;font-size:30px;margin-bottom:4px}.rows a{font-size:42px;font-weight:600;text-underline-offset:8px}
</style></head><body>
<section>
  <img class="logo" src="${logo}" alt="Growthik Media">
  <p class="soft" style="margin-top:56px;font-size:34px">${esc(page.hero.eyebrow)}</p>
  <h1 style="margin-top:14px">${esc(page.hero.title)}</h1>
  <div class="phones" style="margin-top:auto">${phones}</div>
</section>
<section style="padding-top:60px;padding-bottom:40px">
  <h2 style="font-size:57px;white-space:nowrap">${esc(page.reels.title)}</h2>
  <div class="reels">${covers
    .map(
      (reel, index) =>
        `<a href="${reel.href}">${cover(index)}<b>${esc(reel.title)}</b><span class="tap">Tap to watch</span></a>`,
    )
    .join("")}</div>
</section>
<section>
  <h2 style="font-size:84px">${esc(page.result.title)}</h2>
  <div style="display:grid;grid-template-columns:1fr 372px;gap:40px;align-items:center;margin:auto 0">
    <div>${page.result.figures
      .map(
        (figure) =>
          `<div style="margin-bottom:56px"><div class="num">${figure.value}</div><p class="soft">${esc(figure.label)}</p></div>`,
      )
      .join("")}</div>
    <a href="${covers[page.result.cover].href}">${cover(page.result.cover, 'style="width:372px;height:661px;border-radius:28px"')}</a>
  </div>
  <p><a href="${CONTACT_INFO.website}${page.result.href}"><b>${esc(page.result.linkLabel)}</b></a></p>
</section>
<section>
  <h2>${esc(page.services.title)}</h2>
  <ul class="work">${page.services.items
    .map(
      (item) =>
        `<li>${cover(item.cover, `style="object-position:${item.focus}"`)}<div><b>${esc(item.title)}</b>${esc(item.text)}</div></li>`,
    )
    .join("")}</ul>
  <h2>${esc(page.steps.title)}</h2>
  <ol class="steps">${page.steps.items
    .map((step, index) => `<li><span class="num n">${index + 1}</span><span>${esc(step)}</span></li>`)
    .join("")}</ol>
</section>
<section class="end">
  <img class="logo" src="${logoWhite}" alt="Growthik Media">
  <h2 style="font-size:112px;margin-top:150px">${esc(page.closing.title)}</h2>
  <p style="margin:28px 0 56px">${esc(page.closing.byline)}</p>
  <a class="button" href="${whatsapp}">${esc(page.ctaLabel)}</a>
  <div class="rows">
    <div><span>WhatsApp</span><a href="${whatsapp}">${CONTACT_INFO.phone.whatsapp}</a></div>
    <div><span>Call</span><a href="tel:${page.callNumber.replace(/\s/g, "")}">${page.callNumber}</a></div>
    <div><span>Page</span><a href="${pageUrl}">${pageUrl.replace(/^https:\/\/www\.|\/$/g, "")}</a></div>
    <div><span>Instagram</span><a href="${CONTACT_INFO.social.instagram}">@${CONTACT_INFO.social.instagram.split("/").pop()}</a></div>
  </div>
</section>
</body></html>`;

const shareHtml = `<!doctype html><html lang="en"><head>${base}<style>
body{width:1200px;height:630px;overflow:hidden;display:grid;grid-template-columns:1fr 560px;align-items:center;gap:24px;padding:0 44px 0 60px}
h1{font-size:74px} img.logo{height:56px;margin-bottom:54px} p{font-size:27px;margin-top:26px;color:#4b5563}
.phone{width:196px;margin:0 -12px;border-radius:28px;border-width:6px}.phone.main{width:258px}
</style></head><body><div><img class="logo" src="${logo}" alt=""><h1>${esc(page.hero.title)}</h1><p>Growthik Media, Pune</p></div><div class="phones">${phones}</div></body></html>`;

function run(name, html, ...args) {
  const source = path.join(work, `${name}.html`);
  fs.writeFileSync(source, html);
  execFileSync(
    chrome,
    ["--headless=new", "--no-first-run", "--hide-scrollbars", `--user-data-dir=${path.join(work, name)}`,
      "--virtual-time-budget=15000", ...args, pathToFileURL(source).href],
    { stdio: "ignore", timeout: 60_000 },
  );
}

const pdf = path.join(root, "public", page.closing.pdfHref);
fs.mkdirSync(path.dirname(pdf), { recursive: true });
run("pdf", pdfHtml, "--no-pdf-header-footer", `--print-to-pdf=${pdf}`);

const shot = path.join(work, "share.png");
run("share", shareHtml, "--window-size=1200,900", `--screenshot=${shot}`);
const share = path.join(root, "public", page.seo.image);
await sharp(shot).extract({ left: 0, top: 0, width: 1200, height: 630 }).jpeg({ quality: 84 }).toFile(share);

fs.rmSync(work, { recursive: true, force: true });
for (const output of [pdf, share]) {
  console.log(path.relative(root, output), `${Math.round(fs.statSync(output).size / 1024)} KB`);
}
