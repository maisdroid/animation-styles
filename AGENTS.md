# Animation styles in Codex

- Use the existing checkout in Codex Cloud. Read [SKILL.md](SKILL.md) for style selection, story timing and frame review. Follow [CODEX.md](CODEX.md) for setup, rendering and delivery.
- Keep the 39 reference compositions and their IDs available. For a new story, scaffold a separate project or reuse the user's existing film project. Keep each rendition in its own composition.
- Use the local fonts in `public/fonts/` through `src/fonts.ts`. In Codex Cloud, set `ANIMATION_STYLES_BROWSER=/usr/bin/chromium` for the repository's render scripts.
- Run `npm run check`. Before delivering a video, verify its metadata, decode it end to end and inspect representative frames. Give the user a link to the generated MP4.
- Get the user's approval before publishing changes to GitHub.
