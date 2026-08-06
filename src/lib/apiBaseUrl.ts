/**
 * Normalize VITE_API_URL so CapRover misconfigs (missing scheme) don't become
 * relative paths like https://academy.../trizen-academy-backend.../api/v1
 */
export function resolveApiBaseUrl(
  raw: string | undefined,
  fallback = 'https://trizenfypcmsbackend.llp.trizenventures.com/api/v1'
): string {
  let url = (raw || '').trim();

  if (!url) {
    return fallback;
  }

  // Host-only / path-looking values must become absolute URLs
  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url.replace(/^\/+/, '')}`;
  }

  // Strip trailing slash
  url = url.replace(/\/+$/, '');

  // Ensure /api/v1 suffix if only an origin was provided
  if (!/\/api\/v1$/i.test(url)) {
    url = `${url}/api/v1`;
  }

  return url;
}
