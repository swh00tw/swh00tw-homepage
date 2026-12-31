Hi, this is Frank

## Versions

Old designs stay online. The live one is served at `/`, archived ones at `/<id>`,
and the small version label in the footer switches between them.

| Version | Code             | URL   |
| ------- | ---------------- | ----- |
| v1      | `src/app/(v1)`   | `/`   |
| v0      | `src/app/v0`     | `/v0` |

Each version has its own root layout, `globals.css` and `tailwind.config.ts`, so
styles don't leak. Only `src/versions`, `src/utils`, `src/assets`, `public` and the
npm dependencies are shared; don't rename or delete files there that an old
version uses.

To archive v1 and start v2:

1. Move `src/app/(v1)` to `src/app/v1`, and update `content` in its Tailwind config.
2. Set `basePath` in `src/app/v1/content.ts` to `/v1`. Internal links must use it.
3. Create `src/app/(v2)` with its own root layout, and move `not-found.tsx` and
   `[...missing]` there.
4. In `src/versions/registry.ts`, add v2 with path `/` and set v1's path to `/v1`.
5. Render `<VersionSwitcher current="v2" />` in the new footer.
6. Update `redirects` in `next.config.mjs` for any URLs that v2 drops.
