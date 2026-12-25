import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { journal } from '../journal';

export async function GET({ site }: APIContext) {
  const posts = await journal();
  return rss({
    title: 'Lightscape',
    customData: '<copyright>Original writing © 2026 Dr. Nobel Khandaker. All Rights Reserved.</copyright>',
    description: 'Photography journal',
    site: new URL(import.meta.env.BASE_URL, site),
    items: posts.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: import.meta.env.BASE_URL + 'journal/' + id + '/',
    })),
  });
}
