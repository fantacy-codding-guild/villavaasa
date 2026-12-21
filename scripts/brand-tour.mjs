// Makes a Villa Vaasa branded copy of the client's 360° tour (Pano2VR export by Turiya).
// Reads ../villavaasa-originals/360-tour/Villa Vaasa - Offline File (never changed) and writes
// ../villavaasa-originals/360-tour/site, ready to upload to a static host. Run: npm run tour
// Changes: peacock palette instead of brown and grey, ivory logo on the start screen, Villa Vaasa logo and link
// in place of the tour maker's (menu, start screen, right-click menu), and no Turiya start screen when the tour
// is opened inside the website (the site has its own).
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const fromHere = (path) => decodeURIComponent(new URL(path, import.meta.url).pathname).replace(/^\/(\w:)/, "$1");
const root = fromHere("../../villavaasa-originals/360-tour/");
const src = join(root, "Villa Vaasa - Offline File");
const out = join(root, "site");
if (!existsSync(src)) throw new Error(`Tour files not found: ${src}`);

// Copy once (about 13,000 files); the text files below are rewritten from the originals every run.
if (!existsSync(join(out, "tiles"))) {
  console.log("Copying tour files (takes a minute)...");
  cpSync(src, out, { recursive: true, filter: (path) => !path.endsWith("Thumbs.db") });
}

function patch(file, edits) {
  let text = readFileSync(join(src, file), "utf8");
  for (const [from, to] of edits) {
    if (!text.includes(from)) throw new Error(`${file}: "${from}" not found (has the tour export changed?)`);
    text = text.replaceAll(from, to);
  }
  writeFileSync(join(out, file), text);
}

patch("skin.js", [
  ["#352516", "#0A2463"], // dark brown: buttons, menus, ribbon → royal sapphire
  ["rgba(53,37,22,", "rgba(10,36,99,"],
  ["#7e4d2a", "#005F73"], // brown pop-up text → peacock blue
  ["#f6f3e7", "#F8F9FA"], // pop-up background → soft ivory
  ["rgb(86 86 86 \\/ 88%)", "linear-gradient(135deg, rgb(10 36 99 \\/ 94%), rgb(0 95 115 \\/ 90%) 55%, rgb(10 147 150 \\/ 86%))"], // grey start screen
  ['player.openUrl("https:\\/\\/www.turiya.co\\/","_blank");', 'player.openUrl("https:\\/\\/villavaasa.com\\/","_blank");'], // logo link
  ["images/turiya.svg", "images/villavaasa-badge.svg"],
]);

patch("pano.xml", [['<menulink text="Created By TURIYA" url="https://turiya.co/"/>', '<menulink text="Villa Vaasa" url="https://villavaasa.com/"/>']]);

patch("style.min.css", [
  ["--brandColorRGB: #000000", "--brandColorRGB: 10, 36, 99"],
  ["--brandColorHexa: #000000", "--brandColorHexa: #0A2463"],
]);

patch("index.html", [
  ['<meta property="og:url" content="https://www.turiya.co/360/VillaVaasa/" />', '<meta property="og:url" content="https://villavaasa.com/" />'],
  ['<meta name="twitter:site" content="https://www.turiya.co/360/VillaVaasa/" />', '<meta name="twitter:site" content="https://villavaasa.com/" />'],
  [
    "skin=new pano2vrSkin(pano);",
    `skin=new pano2vrSkin(pano);
			// Villa Vaasa: inside the website, skip the start screen (the site has its own).
			if (window.self !== window.top) {
				var vvStarted = false;
				pano.addListener("imagesready", function() {
					if (vvStarted || pano.getIsLoading()) return;
					vvStarted = true;
					skin._welcom_container.onclick();
				});
			}`,
  ],
]);

// Start-screen logo: the client's own logo with ivory lettering, readable on the dark background.
const old = await sharp(join(src, "images/clientlogo1.png")).metadata();
await sharp(fromHere("../public/img/logo-light.webp"))
  .resize({ width: old.width, height: old.height, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(join(out, "images/clientlogo1.png"));

// Badge in place of the tour maker's logo (a 150 x 46 slot): emblem + "VILLA VAASA" in ivory and gold.
const mark = await sharp(fromHere("../public/img/logo-mark-light.webp")).resize({ height: 120 }).png().toBuffer();
const markWidth = (await sharp(mark).metadata()).width;
const words = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${450 - markWidth - 12}" height="138">
  <text x="0" y="80" font-family="Georgia, 'Times New Roman', serif" font-size="30" letter-spacing="5" fill="#F8F9FA">VILLA <tspan fill="#D4AF37">VAASA</tspan></text>
</svg>`);
const badge = await sharp({ create: { width: 450, height: 138, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: mark, left: 0, top: 9 }, { input: words, left: markWidth + 12, top: 0 }])
  .png()
  .toBuffer();
writeFileSync(
  join(out, "images/villavaasa-badge.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 138"><image width="450" height="138" href="data:image/png;base64,${badge.toString("base64")}"/></svg>`,
);
for (const file of ["images/turiya.png", "images/turiya.svg"]) rmSync(join(out, file), { force: true });
console.log(`Branded tour written to ${out}`);
