import fs from 'node:fs';
import path from 'node:path';

export interface EventPhoto {
  url: string;
  filename: string;
  alt: string;
  label: string;
}

export interface AlbumSlide {
  url: string;
  alt: string;
  isFlyer: boolean;
}

export interface HeroSlideItem {
  src: string;
  filename: string;
  alt: string;
}

const PUBLIC_ROOT = path.join(process.cwd(), 'public');
const HERO_IMG_ROOT = path.join(PUBLIC_ROOT, 'images', 'hero');
const EVENTS_IMG_ROOT = path.join(PUBLIC_ROOT, 'images', 'events');
const SUPPORTED_EXTS = new Set(['.webp', '.jpg', '.jpeg', '.png']);

/**
 * Discovers and naturally sorts all supported images inside `public/images/hero/`
 * (e.g., `hero-1.jpg` through `hero-7.jpg`) in sequential order.
 */
export function getHeroSlides(): HeroSlideItem[] {
  if (!fs.existsSync(HERO_IMG_ROOT)) {
    return [];
  }

  const files = fs
    .readdirSync(HERO_IMG_ROOT, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => SUPPORTED_EXTS.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  return files.map((filename) => ({
    src: `/images/hero/${filename}`,
    filename,
    alt: 'Reformers Squad Initiative community highlight',
  }));
}

/**
 * Resolves the first existing asset from a list of public-relative URLs
 * (e.g. `['/images/brand/rsi-8th-edition-flyer.jpg']`) at build time.
 * Returns `undefined` when absent so templates never render broken 404 images.
 */
export function resolveOptionalAsset(publicRelativePaths: string[]): string | undefined {
  for (const rel of publicRelativePaths) {
    const cleanRel = rel.replace(/^\/+/, '');
    if (fs.existsSync(path.join(PUBLIC_ROOT, cleanRel))) {
      return `/${cleanRel}`;
    }
  }
  return undefined;
}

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
    label: `Photo ${idx + 1}`,
    alt: `${eventTitle}`,
  }));
}

export interface BuildAlbumOptions {
  eventTitle: string;
  flyerCandidates?: string[];
  folderName?: string;
  singleImageUrl?: string;
  singleImageAlt?: string;
  singleIsFlyer?: boolean;
  containAll?: boolean;
}

/**
 * Builds an ordered list of album slides for an event card carousel:
 * Slide 1 is the flyer (when present on disk), followed by all naturally sorted
 * event photographs from `public/images/events/<folderName>/` without duplicates.
 */
export function buildEventAlbumSlides(options: BuildAlbumOptions): AlbumSlide[] {
  const {
    eventTitle,
    flyerCandidates = [],
    folderName,
    singleImageUrl,
    singleImageAlt,
    singleIsFlyer = false,
    containAll = false,
  } = options;

  const slides: AlbumSlide[] = [];
  const flyerUrl = resolveOptionalAsset(flyerCandidates);
  const flyerBasename = flyerUrl ? path.posix.basename(flyerUrl).toLowerCase() : null;

  if (flyerUrl) {
    slides.push({
      url: flyerUrl,
      alt: eventTitle,
      isFlyer: true,
    });
  }

  if (folderName) {
    const folderPhotos = getEventGalleryPhotos(folderName, eventTitle);
    for (const photo of folderPhotos) {
      if (flyerBasename && photo.filename.toLowerCase() === flyerBasename) {
        continue;
      }
      slides.push({
        url: photo.url,
        alt: eventTitle,
        isFlyer: containAll,
      });
    }
  }

  if (slides.length === 0 && singleImageUrl) {
    const resolved = resolveOptionalAsset([singleImageUrl]);
    if (resolved) {
      slides.push({
        url: resolved,
        alt: singleImageAlt || eventTitle,
        isFlyer: singleIsFlyer,
      });
    }
  }

  return slides;
}
