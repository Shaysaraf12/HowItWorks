import { request } from './httpClient.js';

export function uploadImage(file) {
  const body = new FormData();
  body.append('image', file);
  return request('POST', '/images', { body });
}

export function imageUrl(id) {
  return `/api/images/${id}`;
}
