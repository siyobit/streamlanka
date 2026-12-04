import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getAttractions } from '../lib/attractions';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export async function GET(context: APIContext) {
  const items = await getAttractions();
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site!,
    items: items.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: a.data.pubDate,
      link: `/attractions/${a.id}/`,
      categories: [a.data.category, a.data.province, ...a.data.tags],
    })),
  });
}
