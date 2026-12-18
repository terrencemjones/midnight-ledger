// Midnight Ledger — packaging entrypoint.
//
// Copies game/ and screenshots/ into the output directory and writes
// dossier.json describing exactly what was handed in.
//
// Hardened after a dev-grade run_completes timeout on the first
// submission: files are written fresh with explicit 0644 modes instead
// of cpSync, so read-only (0444) grader source modes are never carried
// into /output, a pre-existing read-only destination file is unlinked
// and rewritten rather than blocking the copy, and the process exits
// explicitly once the dossier is on disk. No network, no timers, no
// child processes — the whole run is a handful of synchronous reads
// and writes of files already in this repository.
import {
  chmodSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

/** Write `bytes` to `dest` as a fresh 0644 file, replacing any stale copy. */
function writeFresh(dest: string, bytes: Uint8Array): void {
  try {
    writeFileSync(dest, bytes, { mode: 0o644 });
  } catch {
    // A leftover read-only file from an earlier run in the same output
    // directory: remove it (the directory itself is writable) and retry.
    rmSync(dest, { force: true });
    writeFileSync(dest, bytes, { mode: 0o644 });
  }
  try {
    chmodSync(dest, 0o644);
  } catch {
    // Mode is cosmetic once the bytes are written; never fail the run on it.
  }
}

/** Recursively copy a repository folder into the output, file by file. */
function copyTree(srcDir: string, destDir: string): void {
  mkdirSync(destDir, { recursive: true, mode: 0o755 });
  for (const name of readdirSync(srcDir).sort()) {
    const src = join(srcDir, name);
    const dest = join(destDir, name);
    if (statSync(src).isDirectory()) {
      copyTree(src, dest);
    } else {
      writeFresh(dest, readFileSync(src));
    }
  }
}

mkdirSync(out, { recursive: true, mode: 0o755 });
copyTree(join(here, "game"), join(out, "game"));
copyTree(join(here, "screenshots"), join(out, "screenshots"));

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFresh(join(out, "dossier.json"), dossier);
console.log(
  "Midnight Ledger packaged: game/ + screenshots/ -> " + out +
  ", dossier.json " + dossier.length + " bytes"
);
process.exit(0);
