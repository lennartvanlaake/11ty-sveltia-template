import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Read a CSS file relative to the project root and return its contents.
 * Each call reads from disk so edits are picked up on rebuild.
 */
export function loadCss(...segments: string[]): string {
  return readFileSync(join(process.cwd(), ...segments), "utf8");
}
