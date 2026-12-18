import fs from 'node:fs';
import path from 'node:path';

export interface EventPhoto {
  url: string;
  filename: string;
  alt: string;
  label: string;
}

const EVENTS_IMG_ROOT = path.join(process.cwd(), 'public', 'images', 'events');
const SUPPORTED_EXTS = new Set(['.webp', '.jpg', '.jpeg', '.png']);

/**
 * Discovers and naturally sorts all supported image files inside
 * `public/images/events/<folderName>/` at build time so every uploaded photo
 * renders without broken paths or manual filename lists.
 */
export function getEventGalleryPhotos(
  folderName: string | undefined,
  eventTitle: string,
): EventPhoto[] {
  if (!folderName) return [];

  const targetDir = path.join(EVENTS_IMG_ROOT, folderName);
  if (!fs.existsSync(targetDir)) return [];

  const files = fs
    .readdirSync(targetDir, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => SUPPORTED_EXTS.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  return files.map((filename, idx) => ({
    url: `/images/events/${folderName}/${filename}`,
    filename,
    label: `Highlight Photo ${idx + 1}`,
    alt: `${eventTitle} — Highlight Photo ${idx + 1}`,
  }));
}
