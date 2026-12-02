import { mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import sharp from "sharp";

const original = "public/images/furniture/slatted-dining-set.webp";
const variants = {};
await mkdir("public/hero", { recursive: true });
for (const width of [320, 384, 480, 640, 750, 960, 1200, 1600]) {
  const bytes = await sharp(original).resize(width, Math.round(width * 0.8), { fit: "cover" })
    .avif({ quality: 42, effort: 5 }).toBuffer();
  const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 12);
  const url = "/hero/slatted-dining-set-" + width + "-" + hash + ".avif";
  await writeFile("public" + url, bytes);
  variants[width] = url;
}
const preview = await sharp(original).resize(20, 16, {fit:"cover"}).webp({quality:45}).toBuffer();
await writeFile("lib/hero.json", JSON.stringify({ variants, blur: "data:image/webp;base64," + preview.toString("base64") }, null, 2) + "\n");
