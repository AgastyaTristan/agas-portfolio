import { readdir, stat } from "node:fs/promises";
import { extname, join, relative } from "node:path";

const root = join(import.meta.dirname, "..");
const maxBytes = 500_000;
const raster = new Set([".webp", ".png", ".jpg", ".jpeg", ".gif", ".avif", ".heic", ".tif", ".tiff", ".bmp"]);

const problems = [];
let checked = 0;

for (const folder of ["public", "src"]) {
  const entries = await readdir(join(root, folder), { recursive: true, withFileTypes: true });
  for (const entry of entries) {
    const type = extname(entry.name).toLowerCase();
    if (!entry.isFile() || !raster.has(type)) continue;

    const path = join(entry.parentPath, entry.name);
    const { size } = await stat(path);
    checked += 1;
    if (type !== ".webp") problems.push(`${relative(root, path)}: not WebP`);
    if (size > maxBytes) problems.push(`${relative(root, path)}: ${Math.ceil(size / 1000)} KB, limit is 500 KB`);
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${checked} images checked, all WebP and under 500 KB.`);
