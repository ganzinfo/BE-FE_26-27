import { apiRequest } from './client.js';

/**
 * Bejelentkezési kérés küldése a backend /api/login végpontjára.
 */
export function loginUser(identifier, password) {
  return apiRequest('/api/login', {
    method: 'POST',
    body: {
      identifier,
      password,
    },
  });
}
