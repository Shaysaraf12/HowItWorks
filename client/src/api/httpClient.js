const UNAVAILABLE_MESSAGE = 'האתר אינו זמין כרגע. המתינו רגע ונסו שוב.';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function bodyOptions(body) {
  if (body === undefined) return {};
  // The browser sets the multipart header itself.
  if (body instanceof FormData) return { body };
  return { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
}

export async function request(method, path, { body, signal } = {}) {
  let response;
  try {
    response = await fetch(`/api${path}`, { method, signal, ...bodyOptions(body) });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError(
      navigator.onLine
        ? UNAVAILABLE_MESSAGE
        : 'אין חיבור לאינטרנט. בדקו את החיבור ונסו שוב.',
    );
  }

  // The body may not be JSON, e.g. when the dev proxy can't reach the server.
  const json = await response.json().catch(() => null);
  if (!response.ok || !json) {
    throw new ApiError(json?.error?.message ?? UNAVAILABLE_MESSAGE, response.status);
  }
  return json.data;
}
