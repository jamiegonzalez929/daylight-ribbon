import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LOCATIONS } from "../src/locations.mjs";
import { summarizeYear } from "../src/solar.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outPath = path.join(rootDir, "src", "daylight-data.mjs");

const appData = summarizeYear(LOCATIONS);
const content = `export const APP_DATA = ${JSON.stringify(appData, null, 2)};\n`;

await fs.writeFile(outPath, content, "utf8");
console.log(`Wrote ${path.relative(rootDir, outPath)}`);
