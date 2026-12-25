# Lightscape

Photography journal for https://lightscape.photos

Run `npm ci` and `npm run dev` to work locally.

## Add a post

1. Save a photograph in `src/photos/`.
2. Create a Markdown file in `src/posts/`. The filename becomes the URL under `/journal/`.
3. Update the title, date, description, relative cover path, alt text and body. Add `draft: true` to the frontmatter to show a post only in development.

Example frontmatter for `src/posts/first-light.md` with a photo in `src/photos/`:

```yaml
---
title: First Light
date: 2026-12-25
description: Sunrise over the hills.
cover: ../photos/sunrise.jpg
alt: Golden light on a ridge above a foggy valley.
---
```

## Publish

Run `npm run check` and `npm run build`. Use `npm run preview` to inspect the build. Push to `main` to deploy via GitHub Actions. After configuring the custom domain in Pages, rerun the workflow to rebuild links for the new URL. The feed is available at `/rss.xml`.
