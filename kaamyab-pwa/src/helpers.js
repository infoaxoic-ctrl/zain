import { CITIES, SKILLS, I18N } from './data/constants.js';

export function initials(name) {
  return (name || '?').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
}

export function avgRating(profile) {
  if (!profile || !profile.reviews || !profile.reviews.length) return 0;
  return profile.reviews.reduce((a, r) => a + r.rating, 0) / profile.reviews.length;
}

export function starString(n) {
  const full = Math.round(n);
  return '★★★★★'.slice(0, full) + '☆☆☆☆☆'.slice(0, 5 - full);
}

export function cityName(key, lang) {
  const c = CITIES.find(c => c.key === key);
  return c ? c[lang] : key;
}

export function skillObj(key) {
  return SKILLS.find(s => s.key === key);
}

export function skillName(key, lang) {
  const s = skillObj(key);
  return s ? s[lang] : key;
}

export function timeAgo(ts, lang) {
  const t = (k) => I18N[lang][k];
  const diff = Math.floor((Date.now() - ts) / 1000);
  if (diff < 60) return t('justNow');
  if (diff < 3600) return Math.floor(diff / 60) + t('minAgo');
  if (diff < 86400) return Math.floor(diff / 3600) + t('hrsAgo');
  return Math.floor(diff / 86400) + t('daysAgo');
}
