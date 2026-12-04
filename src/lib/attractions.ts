import { getCollection, type CollectionEntry } from 'astro:content';

export type Attraction = CollectionEntry<'attractions'>;

/** Published attractions, newest first. Drafts are visible in `astro dev` only. */
export async function getAttractions(): Promise<Attraction[]> {
  const all = await getCollection('attractions', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
