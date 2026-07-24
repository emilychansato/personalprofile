---
name: photo-drop
description: Use when new photos have been added to public/photos and need a quick check before they show up on the /moments page — verifies format, flags oversized files, checks for likely duplicates, and confirms capture-date EXIF data is present.
---

# Photo Drop

`app/moments/page.tsx` reads `public/photos` directly at request time — dropping a file in is the entire "add a photo" workflow, with no review step. This skill is that review step, run before committing new photos.

## Steps

1. **Find what's new.**
   ```bash
   git status --short public/photos
   ```
   Untracked (`??`) and modified (`M`) entries are what changed. If nothing shows up, tell the user there's nothing new to check and stop.

2. **Check format.** `app/moments/page.tsx`'s `IMAGE_EXTENSIONS` set only picks up `.jpg`, `.jpeg`, `.png`, `.webp` — anything else (e.g. `.MOV`, `.mp4`, `.heic`) is silently invisible on the site. For each new file, check its extension against that set. Flag any that don't match — a dropped video or unconverted HEIC needs the user's attention (convert it, or confirm it's intentionally not meant to appear on `/moments`).

3. **Check file size.** For each new image:
   ```bash
   stat -c "%s %n" public/photos/<filename>
   ```
   (or `ls -la` if `stat` isn't available). Flag anything over ~800KB as a compression candidate — the gallery loads every photo in the folder on page load, so one oversized file slows the whole archive down. Suggest re-exporting at a smaller size or lower quality, not resizing in place without asking.

4. **Check for likely duplicates.** List all filenames in `public/photos` and look for:
   - Exact size matches between two different filenames (same photo, saved twice)
   - Filename patterns suggesting a duplicate export, e.g. `IMG_4743.jpg` next to `IMG_4743(1).jpg` (this pattern already exists once in the folder — treat it as a real thing to watch for, not a hypothetical)

   Flag pairs found; don't delete anything without the user confirming which copy to keep.

5. **Check EXIF capture date.** The moments page's caption ("A moment from June 2025") depends on `DateTimeOriginal`/`CreateDate` EXIF data — photos missing it fall back to a generic "photo N of M" alt text instead. Check each new photo:
   ```bash
   node -e "
   const exifr = require('exifr');
   const fs = require('fs');
   const file = process.argv[1];
   exifr.parse(fs.readFileSync(file), ['DateTimeOriginal', 'CreateDate']).then((data) => {
     const date = data?.DateTimeOriginal ?? data?.CreateDate;
     console.log(file, date ? date.toISOString() : 'NO CAPTURE DATE FOUND');
   });
   " "public/photos/<filename>"
   ```
   Flag any files reporting "NO CAPTURE DATE FOUND" — this matches the known issue already documented in `app/moments/page.tsx`'s comments (some originally-HEIC photos lost their EXIF block during conversion). Not blocking, just worth knowing before it goes live with a generic caption.

6. **Summarize.** Report, per new file: format OK/flagged, size OK/flagged (with the actual KB), duplicate suspicion if any, EXIF date found or missing. Ask the user how they want to handle anything flagged — don't resize, rename, or delete files without confirmation.

## Common mistakes

- Treating this as a blocking gate — nothing here should stop a photo from being added; it's a heads-up, not a rejection. The user decides what to fix.
- Running the EXIF check across the whole folder instead of just the new files from Step 1 — slow and pointless for photos already live on the site.
- Silently resizing/renaming files to "fix" a flag instead of surfacing it and asking.
