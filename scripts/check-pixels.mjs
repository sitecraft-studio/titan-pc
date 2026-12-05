import sharp from "sharp";
const files = ["gpu-4070","ram-corsair","ssd-samsung","monitor-asus","keyboard-hyperx","psu-corsair"];
for (const f of files) {
  const { data, info } = await sharp(`C:/Users/777/AppData/Local/Temp/opencode/titan-raw/${f}.jpg`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const pts = [[0,0],[width-1,0],[0,height-1],[width-1,height-1],[Math.floor(width/2),0],[0,Math.floor(height/2)]];
  const vals = pts.map(([x,y]) => { const o=(y*width+x)*4; return [data[o],data[o+1],data[o+2],data[o+3]]; });
  console.log(f, width, height, JSON.stringify(vals));
}
