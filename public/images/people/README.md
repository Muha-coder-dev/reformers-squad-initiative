# RSI People Portraits Directory

Drop approved, optimised portraits (`.jpg`, `.jpeg`, `.webp`, or `.png`, recommended ~800×600px / 4:3 head-and-shoulders framing) directly into this folder using each person's exact `id` from `src/data/people.ts`.

Astro automatically detects matching files here at build time and wires them into both **PersonCard** and **ProfileModal** (with graceful monogram fallback whenever a file is not yet added).

## Current Confirmed Profile Filenames

### Patrons & Mentors
- `mr-hamzah-thanni.jpg`
- `mr-abdulhakeem-thanni.jpg`

### Founders & Pioneers
- `gbadegeshin-muhammad.jpg`
- `zayyad-olatunde.jpg`
- `olagunju-zulayqah.jpg`
- `alarape-muhammad.jpg`
- `sulayman-taofeeq.jpg`

### Future Additions (Current Executives & Tutors/Volunteers)
Add new entries to `src/data/people.ts` under `category: 'leadership'` or `category: 'volunteers'`, and place matching `<id>.jpg` (or `.webp`/`.png`) files here.
