import sharp from "sharp";
import path from "node:path";

const dir = "C:/Users/777/AppData/Local/Temp/opencode/titan-raw";
const files = ["gpu-4090-new", "cool-kraken-new", "case-lianli-new", "psu-bequiet-new"];
const cellW = 420;
const cellH = 320;
const cols = 2;
const rows = 2;
const composites = [];
for (let i = 0; i < files.length; i++) {
  const x = (i % cols) * cellW;
  const y = Math.floor(i / cols) * cellH;
  const img = await sharp(path.join(dir, files[i] + ".jpg"))
    .resize(cellW - 8, cellH - 8, { fit: "contain", background: "#15151f" })
    .jpeg({ quality: 85 })
    .toBuffer();
  composites.push({ input: img, left: x + 4, top: y + 4 });
}
await sharp({ create: { width: cols * cellW, height: rows * cellH, channels: 3, background: "#0a0a0f" } })
  .composite(composites)
  .jpeg({ quality: 85 })
  .toFile(path.join(dir, "contact-new.jpg"));
console.log("done");
