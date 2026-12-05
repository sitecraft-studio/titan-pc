import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const dir = path.resolve("public/images/products");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".webp")).sort();
const cellW = 280;
const cellH = 210;
const labelH = 24;
const cols = 5;
const rows = Math.ceil(files.length / cols);
const composites = [];

for (let i = 0; i < files.length; i++) {
  const file = files[i];
  const x = (i % cols) * cellW;
  const y = Math.floor(i / cols) * (cellH + labelH);
  const img = await sharp(path.join(dir, file))
    .resize(cellW - 8, cellH - 8, { fit: "contain", background: "#15151f" })
    .jpeg({ quality: 80 })
    .toBuffer();
  composites.push({ input: img, left: x + 4, top: y + 4 });
  const label = file.replace(".webp", "");
  composites.push({
    input: Buffer.from(
      `<svg width="${cellW}" height="${labelH}"><rect width="${cellW}" height="${labelH}" fill="#0a0a0f"/><text x="8" y="17" font-family="Arial" font-size="12" fill="#9fb8ff">${label}</text></svg>`,
    ),
    left: x,
    top: y + cellH,
  });
}

await sharp({ create: { width: cols * cellW, height: rows * (cellH + labelH), channels: 3, background: "#0a0a0f" } })
  .composite(composites)
  .jpeg({ quality: 82 })
  .toFile("C:/Users/777/AppData/Local/Temp/opencode/titan-raw/contact-processed.jpg");
console.log("done", files.length);
