# RSI People Portraits Directory

Drop approved, optimised portraits (`.jpg`, `.jpeg`, `.webp`, or `.png`, recommended ~800×600px / 4:3 head-and-shoulders framing) directly into this folder using each person's exact `id` from `src/data/people.ts`.

Astro automatically detects matching files here at build time and wires them into both **PersonCard** and **ProfileModal** (with graceful monogram fallback whenever a file is not yet added).

## Expected Portrait Filenames (Pending Uploads)

### Patrons & Mentors
- `mr-hamzah-thanni.jpg`
- `engr-temim-yusuf.jpg`
- `engr-idris-akinremi.jpg`
- `ustadh-abdulhakeem-thanni.jpg`
- `dr-dhikrah-akinremi.jpg`
- `mrs-kudrah-ogunmuyiwa.jpg`

### Co-Founder & Pioneer
- `olatunde-zayyad.jpg`
- `sulayman-taofeeq.jpg`

### Uploaded Portraits Currently Wired
- `gbadegeshin-muhammed.jpg`
- `olagunju-sulihat-olajumoke.jpg`
- `muhammad-salisu-babatunde.png`
- `ahmed-khalidah-o..jpg`
- `mubaarakah-aremu.jpg`
- `aminat-bukola-oyerinde.jpg`
- `muhammed-abdulsalam.jpg`
- `opadijo-hudhayfah-a.jpg`
- `fatimah-sulaiman-oziti.jpg`
- `lateef-a-gbadamosi.jpg`
- `idris-abdul-hafeez-akanji.jpg`
- `rahmat-ayotunde-abdul-salam.jpg`
- `jimoh-amidat-omotola.jpg`
- `adeniyi-adeola-aisha.jpg`

### Future Additions (Current Executives & Tutors/Volunteers)
Add new entries to `src/data/people.ts` under `category: 'leadership'` or `category: 'volunteers'`, and place matching `<id>.jpg` (or `.webp`/`.png`) files here.
