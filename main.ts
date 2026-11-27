// news-image-20261127 — entry program.
//
// Copies the single poster image (entry.png) into the output directory
// given by MAKEFUN_OUTPUT_DIR (or /output by default) and verifies the
// copy byte-for-byte, so a truncated or corrupted copy fails loudly
// instead of silently producing a wrong entry.
//
// SPDX-License-Identifier: MIT

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SRC_NAME = "entry.png";

const scriptDir = fileURLToPath(new URL(".", import.meta.url));
const srcPath = join(scriptDir, SRC_NAME);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// PNG signature (magic bytes): a valid PNG always starts with these 8 bytes.
// Reject a corrupt or misnamed source file before copying anything.
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
const srcHeader = readFileSync(srcPath).subarray(0, PNG_SIGNATURE.length);
if (!srcHeader.equals(PNG_SIGNATURE)) {
  throw new Error(
    `invalid PNG signature in ${SRC_NAME}: expected ` +
      `${PNG_SIGNATURE.toString("hex")}, got ${srcHeader.toString("hex")}`,
  );
}

mkdirSync(outDir, { recursive: true });

const destPath = join(outDir, SRC_NAME);
copyFileSync(srcPath, destPath);

const srcSize = statSync(srcPath).size;
const destSize = statSync(destPath).size;
if (srcSize !== destSize) {
  throw new Error(
    `size mismatch after copy: source ${srcSize} bytes, ` +
      `destination ${destSize} bytes`,
  );
}

const srcBytes = readFileSync(srcPath);
const destBytes = readFileSync(destPath);
if (!srcBytes.equals(destBytes)) {
  throw new Error("byte mismatch after copy: destination differs from source");
}

console.log(`copied ${SRC_NAME} (${srcSize} bytes) to ${destPath}`);
