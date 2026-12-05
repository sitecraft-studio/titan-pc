import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const dir = "C:/Users/777/AppData/Local/Temp/opencode/titan-raw";
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".jpg") && f !== "test-unsplash.jpg").sort();
const cellW = 280;
const cellH = 220;
const labelH = 26;
const cols = 5;
const rows = Math.ceil(files.length / cols);
const sheetW = cols * cellW;
const sheetH = rows * (cellH + labelH);

const composites = [];
for (let i = 0; i < files.length; i++) {
  const file = files[i];
  const x = (i % cols) * cellW;
  const y = Math.floor(i / cols) * (cellH + labelH);
  try {
    const img = await sharp(path.join(dir, file))
      .resize(cellW - 8, cellH - 8, { fit: "contain", background: "#15151f" })
      .jpeg({ quality: 80 })
      .toBuffer();
    composites.push({ input: img, left: x + 4, top: y + 4 });
  } catch (e) {
    console.log("ERR", file, e.message);
  }
  const label = file.replace(".jpg", "");
  const svg = Buffer.from(
    `<svg width="${cellW}" height="${labelH}"><rect width="${cellW}" height="${labelH}" fill="#0a0a0f"/><text x="8" y="18" font-family="Arial" font-size="13" fill="#9fb8ff">${label}</text></svg>`,
  );
  composites.push({ input: svg, left: x, top: y + cellH });
}

await sharp({
  create: { width: sheetW, height: sheetH, channels: 3, background: "#0a0a0f" },
})
  .composite(composites)
  .jpeg({ quality: 82 })
  .toFile("C:/Users/777/AppData/Local/Temp/opencode/titan-raw/contact-all.jpg");

console.log("done", files.length, sheetW, sheetH);
