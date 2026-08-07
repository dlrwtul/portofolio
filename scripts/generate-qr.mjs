// Regenerate with: npm run generate:qr
// Produces a static SVG QR code pointing at the live site, embedded at build
// time so no client-side QR library ships in the bundle.
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import QRCode from "qrcode";

const SITE_URL = "https://dlrwtul.github.io/portofolio/";
const outPath = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "public",
  "qr-code.svg"
);

const svg = await QRCode.toString(SITE_URL, {
  type: "svg",
  margin: 1,
  color: { dark: "#111827", light: "#0000" },
});

await writeFile(outPath, svg);
console.log(`QR code for ${SITE_URL} written to ${outPath}`);
