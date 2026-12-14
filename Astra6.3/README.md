# Christmas Memories — December 2026

This is a static photo advent calendar with one window for **every day from December 1 through December 31**, including the days after Christmas. It needs no build step, database, or account.

## Publish the calendar

Upload `index.html`, `winter.css`, `calendar.js` and the entire `photos/` directory together to the same folder on your static website. Keep filenames and capitalization unchanged. The relative links work at the site root or in a subfolder. Open that folder's URL in a modern browser with JavaScript enabled.

**Leave `pics/` off the public server.** It contains the full-size files, which may include personal camera or location metadata. The smaller web copies contain no EXIF data. Only publish photos you are comfortable sharing. The date lock controls the calendar interface, not access to individual files: anyone who knows a public image URL can view it early. For a private audience, restrict access to the site and its images at the hosting provider.

For a local preview, open PowerShell in this directory and run:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Visit <http://127.0.0.1:8000/>. Press Ctrl+C in PowerShell to stop. Previewing over HTTP rather than opening the HTML file directly gives more consistent browser storage behavior.

## How to use it

1. Look for the numbered windows under the Christmas lights. Snow falls over a little winter village, and a small Santa and his reindeer fly across the foreground periodically without blocking clicks.
2. Each window unlocks at **midnight in the visitor's local time** on its matching December 2026 date. Before December 1, all windows are locked. On December 15, windows 1–15 are available and 16–31 are locked. You can catch up in any order. The calendar updates at midnight and when you return to the tab.
3. Select an available window with a click, tap, or Tab followed by Enter or Space. The door swings open slowly, then the photo grows from a tiny image in that window into a full-height viewer. Wide photos fit the screen without cropping or stretching.
4. Click or tap the picture to shrink it back into its window. You can also use the **×** button or Escape. The window now shows a thumbnail. Select it again to revisit that memory.
5. Select a future window and a little reindeer slowly rises from the bottom, says “No, no, no…” with the date to wait for, then slips away. The photo stays closed and does not count toward progress.
6. On December 31 all 31 windows are available. **They stay available permanently** in 2027 and beyond. This calendar does not restart each year. Unlocked windows still wait for you to open them.

The page follows the device's light/dark preference. Enabling reduced motion in device settings skips the decorative flight, snowfall and animated transitions while retaining the photos and date warnings.

## Progress

The counter and thumbnails use the opened day numbers in browser `localStorage` under `christmas-memories:2026`. Progress survives reloads on the same browser profile and site origin. It does not sync between devices or between the local preview and the published site. If storage is unavailable, a message appears and progress lasts only for the current page session. To start over, remove that key in browser developer tools and reload. This does not change which dates are available.

## Photo preparation and maintenance

- The original set contained 31 pictures. Existing JPG and PNG files were kept without re-encoding, preserving their extensions and capitalization. The 15 HEIC files were converted to PNG and the GIF to an animated PNG with all 24 frames. Converted files were checked before their source files were deleted.
- `pics/` holds the numbered full-resolution set. Days 1–20 are oldest first, using camera capture dates and the timestamp in the GIF filename. Days 21–31 are the 11 undated pictures in original filename order. The file number is the day of December.
- `photos/` holds the corresponding WebP display copies (up to 2048 pixels on the longest side) and small previews (up to 320 pixels). Day 2 keeps its animation in the viewer. Full photos are requested only when selected.
- To replace a day, update its numbered source in `pics/` and export both WebP sizes without metadata. For example, for day 8 replace `photos/8.webp` and `photos/8-small.webp`. Upload both web files. Changing `pics/` alone does not update the site.

After publishing, check an available window, close the photo, and reload to confirm its thumbnail returns. If any future days remain, select one to check the reindeer warning. Test on a phone as well as a desktop.
