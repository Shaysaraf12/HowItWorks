import { request } from './httpClient.js';

export function fetchUsers(options) {
  return request('GET', '/users', options);
}
