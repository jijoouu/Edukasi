import sharp from "sharp";
import { readdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const imagesDir = join(__dirname, "..", "public", "images");

const files = readdirSync(imagesDir).filter(f => f.endsWith(".webp"));

async function optimize() {
  for (const file of files) {
    const input = join(imagesDir, file);
    const before = (await sharp(input).metadata()).size;
    
    await sharp(input)
      .webp({ quality: 70, alphaQuality: 80, effort: 6 })
      .toFile(input.replace(".webp", ".opt.webp"));

    // ganti file lama
    const { rmSync, renameSync } = await import("fs");
    rmSync(input);
    renameSync(input.replace(".webp", ".opt.webp"), input);

    const after = (await sharp(input).metadata()).size;
    const saved = ((1 - after / before) * 100).toFixed(1);
    console.log(`  ${file}: ${(before/1024).toFixed(0)}KB → ${(after/1024).toFixed(0)}KB (${saved}% lebih kecil)`);
  }
  console.log(`\n✅ ${files.length} file optimized`);
}

optimize();
