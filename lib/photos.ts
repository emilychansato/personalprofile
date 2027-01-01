import { readdirSync } from "fs";
import path from "path";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const PHOTOS_DIR = path.join(process.cwd(), "public", "photos");

// Recursive so photos organized into subfolders (e.g. public/photos/EATS/)
// show up too — the flat readdirSync this replaced only saw top-level files
// and silently skipped everything in a subfolder.
function walk(dir: string, baseDir: string): string[] {
  const entries = readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(fullPath, baseDir));
    } else if (IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      // Relative to public/photos, forward slashes regardless of OS, so it
      // drops straight into a URL path (`/photos/${relativePath}`).
      files.push(path.relative(baseDir, fullPath).split(path.sep).join("/"));
    }
  }
  return files;
}

// FNV-1a — a simple, fast, deterministic string hash. Used to derive a
// stable sort key per filename, not for anything security-sensitive.
function hashString(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

// Bumping this reshuffles every photo's position — only do that
// deliberately, not as a side effect of an unrelated change.
const SHUFFLE_SEED = "moments-v1";

/**
 * Same scrambled order every time (not Math.random(), which would reorder
 * on every request) — photos that were shot back-to-back at the same place
 * sort right next to each other alphabetically/chronologically, which is
 * exactly what this avoids, without the gallery order changing on refresh.
 * Adding a new photo doesn't reshuffle the existing ones relative to each
 * other, since each file's sort key only depends on its own name.
 */
function shuffleStable(files: string[]): string[] {
  return [...files].sort((a, b) => hashString(SHUFFLE_SEED + a) - hashString(SHUFFLE_SEED + b));
}

/** Relative paths under public/photos, e.g. "EATS/kimbap during sunset overlooking Seoul .jpg". */
export function listPhotoFiles(): string[] {
  return shuffleStable(walk(PHOTOS_DIR, PHOTOS_DIR));
}

export function absolutePhotoPath(relativePath: string): string {
  return path.join(PHOTOS_DIR, relativePath);
}

/**
 * The `/photos/...` URL for a given relative path, with each segment
 * percent-encoded. Several of Emily's real filenames contain characters
 * that break an unencoded URL outright — a leading `#` (e.g. "#1 place to
 * watch sunset - on a surfboard.jpg") gets read as a fragment identifier,
 * not part of the path, so the browser requests the wrong URL and the image
 * just never loads (this is why hovering the Moments trail on the homepage
 * showed nothing for those specific photos). Spaces and parentheses are
 * technically tolerated unencoded in some contexts but not reliably inside
 * a CSS `url(...)`, so every segment gets encoded here rather than only the
 * ones known to be unsafe today.
 */
export function photoHref(relativePath: string): string {
  return "/photos/" + relativePath.split("/").map(encodeURIComponent).join("/");
}

/**
 * A small, compressed version of a photo for grids and trails, made on demand
 * by Next's image optimizer. Newly added photos get one automatically.
 */
export function thumbHref(relativePath: string): string {
  return `/_next/image?url=${encodeURIComponent(photoHref(relativePath))}&w=384&q=75`;
}

// Camera-default filenames (IMG_1234, DSCN0963, DSC_5678, PHOTO123, ...) —
// anything matching this is NOT a real caption Emily typed, just what her
// camera/phone named the file.
const CAMERA_FILENAME_PATTERN = /^(img|dscn|dsc|photo)[-_ ]?\d/i;

/**
 * A photo's filename doubles as its caption when Emily's deliberately named
 * it something other than the camera's default — e.g. "kimbap during
 * sunset overlooking Seoul .jpg" (the exact case that prompted this: she
 * can't save a file without a .jpg extension, and sometimes leaves a
 * trailing space before it, so both the extension and surrounding
 * whitespace are stripped here, not just the extension).
 */
export function captionFromFilename(relativePath: string): string | undefined {
  const base = path.basename(relativePath, path.extname(relativePath)).trim();
  if (!base || CAMERA_FILENAME_PATTERN.test(base)) return undefined;
  return base;
}
