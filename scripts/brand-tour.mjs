// Makes a Villa Vaasa branded copy of the client's 360° tour (Pano2VR export by Turiya).
// Reads ../villavaasa-originals/360-tour/Villa Vaasa - Offline File (never changed) and writes
// ../villavaasa-originals/360-tour/site, ready to upload to a static host. Run: npm run tour
// Changes: peacock palette instead of brown and grey, ivory logo on the start screen, no Turiya logo,
// and no Turiya start screen when the tour is opened inside the website (the site has its own).
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const root = new URL("../../villavaasa-originals/360-tour/", import.meta.url).pathname.replace(/^\/(\w:)/, "$1");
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
]);

patch("style.min.css", [
  ["--brandColorRGB: #000000", "--brandColorRGB: 10, 36, 99"],
  ["--brandColorHexa: #000000", "--brandColorHexa: #0A2463"],
]);

patch("index.html", [
  [
    "skin=new pano2vrSkin(pano);",
    `skin=new pano2vrSkin(pano);
			// Villa Vaasa: hide the tour maker's logo; inside the website, skip the start screen (the site has its own).
			skin.findElements("TURIYA").forEach(function(e) { e.style.setProperty("display", "none", "important"); });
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
await sharp(new URL("../public/img/logo-light.webp", import.meta.url).pathname.replace(/^\/(\w:)/, "$1"))
  .resize({ width: old.width, height: old.height, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(join(out, "images/clientlogo1.png"));

rmSync(join(out, "images/turiya.png"), { force: true });
console.log(`Branded tour written to ${out}`);
