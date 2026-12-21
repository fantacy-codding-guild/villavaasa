// Converts the client's original photos and logo files into small web files.
// Originals stay outside the project in ../villavaasa-originals (never commit them).
// Run with: npm run images   (files that already exist are skipped; delete one to redo it)
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import sharp from "sharp";

const SRC = join(import.meta.dirname, "../../villavaasa-originals");
const IMG = join(import.meta.dirname, "../public/img");
const APP = join(import.meta.dirname, "../src/app");

// Room photo folders do not match room names. Matched from the door nameplates in the photos
// (20 Dec 2026). Numbers pick photos from the folder in name order; the first is the cover.
// Room 7 has a "Blue Bell" nameplate and Room 8 a "Daisy" one: confirm with the client.
const ROOMS = {
  magnolia: ["Building 1/Room 5", [3, 1, 2, 4]], // "Magnolia" nameplate
  cosmos: ["Building 1/Room 2", [1, 2, 3, 4, 6, 5]], // confirm: may be swapped with Oleander
  peony: ["Building 1/Room 4", [2, 1, 4, 3, 6, 5, 7]], // "Peony" nameplate
  oleander: ["Building 1/Room 3", [1, 2, 3, 4, 5, 6, 7]], // confirm: may be swapped with Cosmos
  iris: ["Building 1/Room 1", [2, 1, 3, 4, 10, 5, 6, 7, 8, 9]], // only other set with two beds
  "forget-me-not": ["Building 2/Room 7", [1, 4, 5, 3, 2, 6, 7]], // photo 8 ("Blue Bell" plate) left out
  buttercup: ["Building 2/Room 6", [6, 4, 7, 5, 2, 1, 3, 8]], // "Buttercup" nameplate
  lavender: ["Building 2/Room 8", [2, 3, 4, 5, 6, 1]], // photo 7 ("Daisy" plate) left out
  "sweet-pea": ["Building 2/Room 9", [5, 1, 2, 3, 4, 6, 7]],
};

const isPhoto = (f) => /\.jpe?g$/i.test(f);
const list = (folder) => readdirSync(join(SRC, folder)).filter(isPhoto).sort();
let made = 0;

async function photo(from, to) {
  const out = join(IMG, to);
  if (existsSync(out)) return;
  mkdirSync(dirname(out), { recursive: true });
  await sharp(join(SRC, from)).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 72 }).toFile(out);
  made++;
}

// Lettering in the logo is dark brown; on dark backgrounds we swap it for ivory and keep the gold.
async function ivoryLettering(input) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const gold = [163, 122, 55], ivory = [248, 249, 250];
  for (let i = 0; i < data.length; i += 4) {
    const t = Math.max(0, Math.min(1, (data[i] - 53) / 110));
    for (let c = 0; c < 3; c++) data[i + c] = Math.round(ivory[c] * (1 - t) + gold[c] * t);
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
}
const trim = (input) => sharp(input).trim({ threshold: 1 }).png().toBuffer();

async function logos() {
  if (existsSync(join(IMG, "divider.webp"))) return;
  const full = await trim(join(SRC, "Villa Vaasa-01.png"));
  const second = await trim(join(SRC, "Villa Vaasa-02.png"));
  const divider = await trim(join(SRC, "Villa Vaasa-03.png"));
  const { width, height } = await sharp(second).metadata();
  // The emblem is the top 82% of the logo without its divider line
  const emblem = await trim(await ivoryLettering(await sharp(second).extract({ left: 0, top: 0, width, height: Math.round(height * 0.82) }).toBuffer()));
  await sharp(full).resize({ width: 1200 }).png({ palette: true }).toFile(join(IMG, "logo.png"));
  await sharp(await ivoryLettering(full)).resize({ width: 660 }).webp({ quality: 90 }).toFile(join(IMG, "logo-light.webp"));
  await sharp(emblem).resize({ height: 240 }).webp({ quality: 90 }).toFile(join(IMG, "logo-mark-light.webp"));
  await sharp(divider).resize({ width: 720 }).webp({ quality: 90 }).toFile(join(IMG, "divider.webp"));
  for (const [file, size] of [["icon.png", 192], ["apple-icon.png", 180]]) {
    const inner = await sharp(emblem).resize({ width: Math.round(size * 0.82), height: Math.round(size * 0.82), fit: "inside" }).toBuffer();
    await sharp({ create: { width: size, height: size, channels: 4, background: "#0A2463" } }).composite([{ input: inner }]).png().toFile(join(APP, file));
  }
  made += 6;
}

// Phones get a portrait crop of the wide drone photo, which would be blurry stretched to fit.
async function heroMobile() {
  const out = join(IMG, "hero-mobile.webp");
  if (existsSync(out)) return;
  const input = join(SRC, "DJI_20261210183403_0015_D.jpg");
  const { width, height } = await sharp(input).metadata();
  const w = Math.round(height * 0.62);
  await sharp(input).extract({ left: Math.round(width * 0.49 - w / 2), top: 0, width: w, height }).resize({ height: 1600 }).webp({ quality: 75 }).toFile(out);
  made++;
}

for (const [slug, [folder, order]] of Object.entries(ROOMS)) {
  const files = list(folder);
  for (const [i, n] of order.entries()) await photo(join(folder, files[n - 1]), `rooms/${slug}/${String(i + 1).padStart(2, "0")}.webp`);
}
for (const folder of ["Building 3", "Reception"]) {
  for (const f of list(folder)) await photo(join(folder, f), `${folder.toLowerCase().replace(" ", "-")}/${f.toLowerCase().replace(/\.jpe?g$/i, ".webp")}`);
}
for (const f of readdirSync(SRC).filter(isPhoto)) await photo(f, `resort/${f.toLowerCase().replace(/\.jpe?g$/i, ".webp")}`);
await heroMobile();
await logos();
console.log(`Done: ${made} new files.`);
