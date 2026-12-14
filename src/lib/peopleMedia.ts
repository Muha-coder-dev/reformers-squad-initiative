import fs from 'node:fs';
import path from 'node:path';

const PEOPLE_IMG_DIR = path.join(process.cwd(), 'public', 'images', 'people');
const SUPPORTED_EXTS = ['.webp', '.jpg', '.jpeg', '.png'];

/**
 * Resolves a portrait path under `/images/people/` if a matching file exists on disk.
 * Returns `undefined` when absent so PersonCard and ProfileModal render the monogram
 * placeholder cleanly without issuing broken 404 image requests.
 */
export function resolvePersonPhoto(personId: string, explicitPhotoUrl?: string): string | undefined {
  if (explicitPhotoUrl) {
    if (explicitPhotoUrl.startsWith('/')) {
      const candidate = path.join(process.cwd(), 'public', explicitPhotoUrl.replace(/^\/+/, ''));
      if (fs.existsSync(candidate)) {
        return explicitPhotoUrl;
      }
    } else {
      return explicitPhotoUrl;
    }
  }

  for (const ext of SUPPORTED_EXTS) {
    const fileName = `${personId}${ext}`;
    if (fs.existsSync(path.join(PEOPLE_IMG_DIR, fileName))) {
      return `/images/people/${fileName}`;
    }
  }

  return undefined;
}
