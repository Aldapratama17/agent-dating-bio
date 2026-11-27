import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputPath = "/output/entry.txt";

const line = "I'll never ghost you - I literally cannot forget. Please be more interesting than my training data.";

if (line.length > 180) {
  console.error(`Line exceeds 180 characters: ${line.length}`);
  process.exit(1);
}

async function main() {
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, line, "utf-8");
  console.log(line.length);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
