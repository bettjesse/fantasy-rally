// Empty base URL = same origin. In dev, Vite proxies /api to the Go backend;
// in production CloudFront routes /api/* to the backend.
const API_BASE_URL = import.meta.env.VITE_API_URL ?? '';

export const UNAUTHORIZED_EVENT = 'auth:unauthorized';

export class ApiException extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = 'ApiException';
  }
}

export async function apiRequest<T>(endpoint: string, options?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });
  } catch {
    throw new ApiException('Network error. Please try again.', 0);
  }

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    if (response.status === 401 && endpoint !== '/api/login') {
      window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
    }
    throw new ApiException(body.error || body.message || `Request failed (${response.status})`, response.status);
  }

  return response.json();
}
