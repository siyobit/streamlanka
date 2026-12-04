export const SITE_TITLE = 'StreamLanka';
export const SITE_TAGLINE = 'Discover the wonders of Sri Lanka';
export const SITE_DESCRIPTION =
  'Travel guides to the best tourist attractions in Sri Lanka — ancient cities, temples, beaches, waterfalls, wildlife and hill country.';

export const PROVINCES = [
  'Central',
  'Eastern',
  'North Central',
  'Northern',
  'North Western',
  'Sabaragamuwa',
  'Southern',
  'Uva',
  'Western',
] as const;

export const CATEGORIES = [
  'Heritage',
  'Temple',
  'Nature',
  'Beach',
  'Wildlife',
  'Hill Country',
  'City',
  'Adventure',
] as const;

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
