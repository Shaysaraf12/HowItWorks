import { request } from './httpClient.js';

export function fetchCurrentUser() {
  return request('GET', '/auth/me');
}

export function login(credentials) {
  return request('POST', '/auth/login', { body: credentials });
}

export function register(details) {
  return request('POST', '/auth/register', { body: details });
}

export function logout() {
  return request('POST', '/auth/logout');
}

export function completeGuide(slug) {
  return request('PUT', `/users/me/completed/${encodeURIComponent(slug)}`);
}
