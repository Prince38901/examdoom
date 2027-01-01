# ExamDoom

Narula Institute of Technology exam revision for the whole college — B.Tech
all branches and semesters, M.Tech, Diploma, MCA, BCA, BBA — with countdown,
revision sheets, PYQs, official syllabus and lab viva. Black-green doomsday
glass theme; content is static and read-only, personal progress (ticks,
forget list, branch choice) lives in each student's phone localStorage.

## Source layout

- `client/src/` — React client (glass UI, programme catalog, syllabus subjects)
- `server/src/` — typed actions + verified content data (`server/src/data/`)
- `drizzle/` — database migrations (no tables; content is static)
- `DATA-PLAN.md` — data sources and provenance

## Binary assets

The Doom artwork (`client/src/assets/*.webp`, `icon.webp`) is stored as
base64 text (`*.webp.b64`) because it was pushed through a text-only
snapshot. After cloning, restore the real images byte-for-byte:

```sh
sh scripts/restore-assets.sh
```
