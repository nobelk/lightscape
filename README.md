# Lightscape

Photography journal for https://lightscape.photos

Run `npm ci` and `npm run dev` to work locally.

## Add a post

1. Save a photograph in `src/photos/`.
2. Copy `src/posts/quiet-water.md` to a new Markdown file in the same directory. The filename becomes the URL under `/journal/`.
3. Update the title, date, description, relative cover path, alt text and body. Add `draft: true` to the frontmatter to show a post only in development.

The sample post is public in the build. Replace it or mark it as a draft before publishing.

## Publish

Run `npm run check` and `npm run build`. Use `npm run preview` to inspect the build. Push to `main` to deploy via GitHub Actions. After configuring the custom domain in Pages, rerun the workflow to rebuild links for the new URL. The feed is available at `/rss.xml`.
