import { request } from './httpClient.js';

const guidePath = (slug) => `/guides/${encodeURIComponent(slug)}`;

export function fetchCategories(options) {
  return request('GET', '/categories', options);
}

export function fetchGuides({ category, search } = {}, options) {
  const params = new URLSearchParams();
  if (category) params.set('category', category);
  if (search) params.set('search', search);
  return request('GET', `/guides?${params}`, options);
}

export function fetchAllGuides(options) {
  return fetchGuides({}, options);
}

export function fetchGuide(slug, options) {
  return request('GET', guidePath(slug), options);
}

export function createGuide(guide) {
  return request('POST', '/guides', { body: guide });
}

export function updateGuide(slug, guide) {
  return request('PUT', guidePath(slug), { body: guide });
}

export function deleteGuide(slug) {
  return request('DELETE', guidePath(slug));
}
