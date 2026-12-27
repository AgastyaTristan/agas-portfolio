# agas-portfolio

Personal portfolio of Agastya Tristan: one page with projects on a shelf of VHS tapes, photos in folders, and a postcard for contact. Built with Next.js, TypeScript, Tailwind CSS and Motion.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Local server |
| `npm run lint` | ESLint |
| `npm run build` | Production build and type check |
| `npm run start` | Serves the production build |
| `npm run check:images` | Fails on any photo that is not WebP or is over 500 KB |

## Change the content

All text and lists live in `src/data`. The page picks up changes from there.

| To change | Edit |
|---|---|
| Name, intro, bio, contacts | `src/data/profile.ts` |
| Projects | `src/data/projects.ts` |
| The look of a project's tape | `src/data/tapes.ts` (optional, there is a plain default) |
| Photos in the gallery | `src/data/photos.ts` |
| Teams, study and photography history | `src/data/history.ts` |
| Skills in the dock | `src/data/skills.ts` |

To add a photo, convert it to WebP under 500 KB, put it in `public/images`, and add an entry to `src/data/photos.ts`:

```bash
cwebp -resize 1600 0 -size 450000 photo.jpg -o public/images/photo.webp
```

## Where things are

- `src/app`: the page, global styles and one stylesheet per section, plus the icons and the link preview image
- `src/components`: the sections and their parts
- `docs/PLAN.md` and `docs/PROGRESS.md`: plan and progress log, in Indonesian
- `docs/CREDITS.md`: where every image comes from

## Deploy

The site is fully static after `npm run build` and is set up for Vercel. Vercel provides the production address during the build, and the canonical link and link preview use it. On another host, set `VERCEL_PROJECT_PRODUCTION_URL` to the domain without `https://`.

## Rights

Photos and portraits belong to Agastya Tristan. Project screenshots belong to their teams.
