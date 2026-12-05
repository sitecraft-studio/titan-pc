import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const RAW = "C:/Users/777/AppData/Local/Temp/opencode/titan-raw";
const OUT = path.resolve("public/images/products");
fs.mkdirSync(OUT, { recursive: true });

const W = 1200;
const H = 900;

/** @typedef {'cover'|'cutout'|'contain'} Mode */

/** @type {{raw: string, out: string, mode: Mode, hue?: number}[]} */
const jobs = [
  { raw: "hero", out: "pc-nova", mode: "cover" },
  { raw: "pc-vortex", out: "pc-vortex", mode: "cover" },
  { raw: "pc-pulse", out: "pc-pulse", mode: "cover" },
  { raw: "gpu-4090", out: "pc-apex", mode: "cover" },
  { raw: "pc-mini", out: "pc-mini", mode: "cover" },
  { raw: "pc-elite", out: "pc-elite", mode: "cover" },

  { raw: "gpu-4090-new", out: "gpu-4090", mode: "cover", hue: 212 },
  { raw: "gpu-4080", out: "gpu-4080", mode: "cover" },
  { raw: "gpu-4070", out: "gpu-4070", mode: "cutout" },
  { raw: "gpu-7900", out: "gpu-7900", mode: "cutout" },

  { raw: "cpu-intel", out: "cpu-intel", mode: "cover" },
  { raw: "cpu-amd", out: "cpu-amd", mode: "cover" },

  { raw: "mb-asus", out: "mb-asus", mode: "cover" },
  { raw: "mb-msi", out: "mb-msi", mode: "cover" },
  { raw: "mb-gigabyte", out: "mb-gigabyte", mode: "cover" },

  { raw: "ram-kingston", out: "ram-kingston", mode: "cover" },
  { raw: "ram-corsair", out: "ram-corsair", mode: "cutout" },
  { raw: "ram-gskill", out: "ram-gskill", mode: "cutout" },

  { raw: "ssd-samsung", out: "ssd-samsung", mode: "cutout" },
  { raw: "ssd-samsung-2", out: "ssd-samsung-2", mode: "cutout" },
  { raw: "ssd-wd", out: "ssd-wd", mode: "cutout" },

  { raw: "psu-seasonic", out: "psu-seasonic", mode: "cutout" },
  { raw: "psu-bequiet", out: "psu-bequiet", mode: "cutout" },
  { raw: "psu-corsair", out: "psu-corsair", mode: "cutout" },

  { raw: "case-lianli", out: "case-lianli", mode: "cover" },
  { raw: "case-nzxt", out: "case-nzxt", mode: "cover" },
  { raw: "case-fractal", out: "case-fractal", mode: "cover" },

  { raw: "cool-kraken-new", out: "cool-kraken", mode: "cover" },
  { raw: "cool-kraken", out: "cool-arctic", mode: "cover" },
  { raw: "cool-noctua", out: "cool-noctua", mode: "cover" },

  { raw: "monitor-asus", out: "monitor-asus", mode: "cutout" },
  { raw: "monitor-lg", out: "monitor-lg", mode: "cover" },
  { raw: "monitor-samsung", out: "monitor-samsung", mode: "cover" },

  { raw: "mouse-logitech", out: "mouse-logitech", mode: "contain" },
  { raw: "keyboard-razer", out: "keyboard-razer", mode: "cover" },
  { raw: "keyboard-hyperx", out: "keyboard-hyperx", mode: "cutout" },
  { raw: "headset-steelseries", out: "headset-steelseries", mode: "contain" },

  { raw: "assembly", out: "assembly", mode: "cover" },
];

function gradientCanvas() {
  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="g" cx="50%" cy="42%" r="70%">
        <stop offset="0" stop-color="#1a2440"/>
        <stop offset="0.5" stop-color="#101019"/>
        <stop offset="1" stop-color="#0a0a10"/>
      </radialGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#g)"/>
  </svg>`;
  return sharp(Buffer.from(svg)).png().toBuffer();
}

function removeWhiteBackground(input) {
  const { data, info } = input;
  const { width, height } = info;
  const px = new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
  const total = width * height;
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const nearWhite = (i) => {
    const o = i * 4;
    return px[o] > 235 && px[o + 1] > 235 && px[o + 2] > 235;
  };

  const push = (i) => {
    if (visited[i]) return;
    if (!nearWhite(i)) return;
    visited[i] = 1;
    queue[tail++] = i;
  };

  for (let x = 0; x < width; x++) {
    push(x);
    push((height - 1) * width + x);
  }
  for (let y = 0; y < height; y++) {
    push(y * width);
    push(y * width + width - 1);
  }

  while (head < tail) {
    const i = queue[head++];
    const x = i % width;
    const y = (i / width) | 0;
    px[i * 4 + 3] = 0;
    if (x > 0) push(i - 1);
    if (x < width - 1) push(i + 1);
    if (y > 0) push(i - width);
    if (y < height - 1) push(i + width);
  }

  return sharp(Buffer.from(px), { raw: { width, height, channels: 4 } }).png().toBuffer();
}

async function processJob(job) {
  let pipeline = sharp(path.join(RAW, job.raw + ".jpg")).rotate();

  if (job.hue) {
    pipeline = pipeline.modulate({ hue: job.hue, saturation: 0.92, brightness: 0.96 });
  }

  if (job.mode === "cover") {
    return pipeline
      .resize(W, H, { fit: "cover", position: "centre" })
      .webp({ quality: 84, effort: 5 })
      .toFile(path.join(OUT, job.out + ".webp"));
  }

  if (job.mode === "contain") {
    const resized = await pipeline
      .resize(W - 80, H - 80, { fit: "contain", background: { r: 10, g: 10, b: 16, alpha: 1 } })
      .png()
      .toBuffer();
    const canvas = await gradientCanvas();
    return sharp(canvas)
      .composite([{ input: resized, gravity: "center" }])
      .webp({ quality: 84, effort: 5 })
      .toFile(path.join(OUT, job.out + ".webp"));
  }

  // cutout
  const { data, info } = await pipeline.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const cutout = await removeWhiteBackground({ data, info });
  const trimmed = await sharp(cutout).trim({ threshold: 1 }).toBuffer();
  const resized = await sharp(trimmed)
    .resize(W - 120, H - 100, { fit: "inside", withoutEnlargement: true })
    .png()
    .toBuffer();
  const shadow = await sharp(resized).blur(26).modulate({ brightness: 0 }).ensureAlpha(0.45).png().toBuffer();
  const canvas = await gradientCanvas();

  return sharp(canvas)
    .composite([
      { input: shadow, gravity: "center", top: 0, left: 0 },
      { input: resized, gravity: "center" },
    ])
    .webp({ quality: 84, effort: 5 })
    .toFile(path.join(OUT, job.out + ".webp"));
}

for (const job of jobs) {
  const src = path.join(RAW, job.raw + ".jpg");
  if (!fs.existsSync(src)) {
    console.log("MISSING", job.raw);
    continue;
  }
  try {
    await processJob(job);
    console.log("OK", job.out, job.mode);
  } catch (error) {
    console.log("FAIL", job.out, error.message);
  }
}

// Hero image (portrait-ish crop) and OG image
await sharp(path.join(RAW, "hero.jpg"))
  .resize(1600, 1800, { fit: "cover", position: "centre" })
  .webp({ quality: 86, effort: 5 })
  .toFile(path.join(OUT, "hero.webp"));

const ogBase = await sharp(path.join(RAW, "hero.jpg"))
  .resize(1200, 630, { fit: "cover" })
  .modulate({ brightness: 0.55 })
  .toBuffer();

const ogOverlay = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#05050A" stop-opacity="0.96"/>
      <stop offset="0.62" stop-color="#05050A" stop-opacity="0.72"/>
      <stop offset="1" stop-color="#05050A" stop-opacity="0.15"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#fade)"/>
  <rect x="72" y="86" width="46" height="46" rx="12" fill="#0055FF"/>
  <path d="M100 96 88 114h8l-2 14 13-20h-8l3-12Z" fill="#fff"/>
  <text x="132" y="119" font-family="Arial, sans-serif" font-size="26" font-weight="700" fill="#ffffff" letter-spacing="1">PLAYZONE <tspan fill="#00A3FF">SPb</tspan></text>
  <text x="72" y="286" font-family="Arial, sans-serif" font-size="76" font-weight="800" fill="#ffffff">Игровые компьютеры</text>
  <text x="72" y="372" font-family="Arial, sans-serif" font-size="76" font-weight="800" fill="#00A3FF">TITAN</text>
  <text x="74" y="440" font-family="Arial, sans-serif" font-size="26" fill="#B9B9C9">Сборка в СПб · Тест 48 часов · Гарантия 3 года</text>
  <rect x="72" y="500" width="236" height="58" rx="14" fill="#0055FF"/>
  <text x="104" y="537" font-family="Arial, sans-serif" font-size="21" font-weight="700" fill="#ffffff">playzonespb.ru</text>
</svg>`);

await sharp(ogBase)
  .composite([{ input: ogOverlay }])
  .jpeg({ quality: 88 })
  .toFile(path.resolve("public/og-image.jpg"));

console.log("DONE");
