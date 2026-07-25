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

/** Relative paths under public/photos, e.g. "EATS/kimbap during sunset overlooking Seoul .jpg". */
export function listPhotoFiles(): string[] {
  return walk(PHOTOS_DIR, PHOTOS_DIR).sort();
}

export function absolutePhotoPath(relativePath: string): string {
  return path.join(PHOTOS_DIR, relativePath);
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
