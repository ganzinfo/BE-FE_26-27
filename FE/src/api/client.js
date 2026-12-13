/**
 * Közös HTTP kliens a backend (/api) hívásokhoz.
 * Automatikusan kezeli a JSON fejléceket, a mentett tokent és a hibákat.
 */
export async function apiRequest(url, options = {}) {
  const { method = 'GET', body, headers = {} } = options;

  // Mentett token kiolvasása (ha már be van lépve a felhasználó)
  let token = null;
  try {
    const saved = localStorage.getItem('authUser');
    token = saved ? JSON.parse(saved)?.token : null;
  } catch {
    token = null;
  }

  const requestHeaders = {
    ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...headers,
  };

  let response;
  try {
    response = await fetch(url, {
      method,
      headers: requestHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Nem sikerült csatlakozni a szerverhez.');
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.error || data.message || `Szerverhiba (${response.status}).`);
    error.status = response.status;
    throw error;
  }

  return data;
}
