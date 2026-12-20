import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = "src/assets";
const files = [];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(fullPath);
    else if (/\.(jpe?g|png)$/i.test(entry.name) && !entry.name.includes(".asset")) files.push(fullPath);
  }
}

walk(root);

for (const file of files) {
  const output = file.replace(/\.(jpe?g|png)$/i, ".webp");
  const width = file.includes("counsellor")
    ? 400
    : file.includes("pexels-pixabay") || file.includes("college-campus")
      ? 1600
      : file.includes("question") || file.includes(`${path.sep}images${path.sep}`)
        ? 800
        : 1600;

  await sharp(file)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toFile(output);

  console.log(`${file} -> ${output}`);
}
