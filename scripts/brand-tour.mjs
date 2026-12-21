// Makes a Villa Vaasa branded copy of the client's 360° tour (Pano2VR export by Turiya).
// Reads ../villavaasa-originals/360-tour/Villa Vaasa - Offline File (never changed). Run: npm run tour
// Writes the changed files (about 2 MB) to public/tour/. The site serves them at /tour/; every other tour file
// (photo tiles, previews, fonts) is fetched from Turiya's hosted copy through the /tour rewrite in next.config.ts,
// so the browser sees one origin and no separate host is needed.
// `npm run tour -- --full` also writes a complete standalone copy to ../villavaasa-originals/360-tour/site.
// Changes: peacock palette instead of brown and grey, ivory logo on the start screen, Villa Vaasa logo and link
// in place of the tour maker's (menu, start screen, right-click menu), and no Turiya start screen when the tour
// is opened inside the website (the site has its own).
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import sharp from "sharp";

const fromHere = (path) => decodeURIComponent(new URL(path, import.meta.url).pathname).replace(/^\/(\w:)/, "$1");
const root = fromHere("../../villavaasa-originals/360-tour/");
const src = join(root, "Villa Vaasa - Offline File");
const full = process.argv.includes("--full");
const outs = [fromHere("../public/tour")];
if (full) outs.push(join(root, "site"));
if (!existsSync(src)) throw new Error(`Tour files not found: ${src}`);

// Full copy once (about 13,000 files); the changed files below are rewritten every run.
if (full && !existsSync(join(outs[1], "tiles"))) {
  console.log("Copying tour files (takes a minute)...");
  cpSync(src, outs[1], { recursive: true, filter: (path) => !path.endsWith("Thumbs.db") });
}

function write(file, data) {
  for (const out of outs) {
    mkdirSync(dirname(join(out, file)), { recursive: true });
    writeFileSync(join(out, file), data);
  }
}

// Served from the site as they are (Turiya's server does not have the last two; it loads them from a CDN).
for (const file of ["pano2vr_player.js", "gallery.js", "gallery.css"]) write(file, readFileSync(join(src, file)));

function patch(file, edits) {
  let text = readFileSync(join(src, file), "utf8");
  for (const [from, to] of edits) {
    const found = from instanceof RegExp ? from.test(text) : text.includes(from);
    if (!found) throw new Error(`${file}: "${from}" not found (has the tour export changed?)`);
    text = from instanceof RegExp ? text.replace(from, to) : text.replaceAll(from, to);
  }
  write(file, text);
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

patch("pano.xml", [
  ['<menulink text="Created By TURIYA" url="https://turiya.co/"/>', '<menulink text="Villa Vaasa" url="https://villavaasa.com/"/>'],
  ['comment="https://www.turiya.co/360/VillaVaasa/" author="Turiya Avastha"', 'comment="https://villavaasa.com/" author="Villa Vaasa"'],
]);

// Bottom of the Explore menu: the tour's own white-label switch, so no tour-maker logo or link is added.
// (The Villa Vaasa logo is already at the top of the menu.)
patch("script.min.js", [
  ['const isWhiteLabeled=pano.getVariableValue("isWhiteLabeled");', "const isWhiteLabeled=true;"],
  ['window.open("https://www.turiya.co/","_blank")', 'window.open("https://villavaasa.com/","_blank")'],
]);

patch("style.min.css", [
  ["--brandColorRGB: #000000", "--brandColorRGB: 10, 36, 99"],
  ["--brandColorHexa: #000000", "--brandColorHexa: #0A2463"],
]);

patch("index.html", [
  ['<meta property="og:url" content="https://www.turiya.co/360/VillaVaasa/" />', '<meta property="og:url" content="https://villavaasa.com/" />'],
  ["360° Virtual Tours by Turiya, ", "Villa Vaasa, Chikkamagaluru, boutique resort, "],
  ["360° Virtual Tours by Turiya | Virtual Reality | Digital Twin | Virtual Farmstay Tour | Immersive Marketing", "360° Virtual Tour of Villa Vaasa, Chikkamagaluru"],
  ['<meta name="author" content="Turiya Avastha" />', '<meta name="author" content="Villa Vaasa" />'],
  ["https://www.turiya.co/360/VillaVaasa/images/thumbnail.png", "https://villavaasa.com/tour/images/thumbnail.png"],
  ['<meta name="twitter:site" content="https://www.turiya.co/360/VillaVaasa/" />', '<meta name="twitter:site" content="https://villavaasa.com/" />'],
  // The tour maker's Google Analytics: not ours, and not in our privacy notice.
  [/<!-- Google tag \(gtag\.js\) -->[\s\S]*?gtag\('config'[^<]*<\/script>/, ""],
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
write(
  "images/clientlogo1.png",
  await sharp(fromHere("../public/img/logo-light.webp"))
    .resize({ width: old.width, height: old.height, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer(),
);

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
write(
  "images/villavaasa-badge.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 138"><image width="450" height="138" href="data:image/png;base64,${badge.toString("base64")}"/></svg>`,
);
if (full) for (const file of ["images/turiya.png", "images/turiya.svg"]) rmSync(join(outs[1], file), { force: true });
console.log(`Branded tour files written to ${outs.join(" and ")}`);
