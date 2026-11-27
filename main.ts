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
