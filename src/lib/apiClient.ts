import { ApiError } from './errors';
import { logger } from './logger';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? '';

let authToken: string | null = null;
export function setAuthToken(token: string | null) {
  authToken = token;
}

type Options = Omit<RequestInit, 'body'> & { body?: unknown };

async function request<T>(path: string, opts: Options = {}): Promise<T> {
  const { body, headers, ...rest } = opts;
  let res: Response;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      ...rest,
      headers: {
        'Content-Type': 'application/json',
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        ...headers,
      },
      body: body != null ? JSON.stringify(body) : undefined,
    });
  } catch (e) {
    logger.error('network', path, e);
    throw new ApiError(0, 'Network error', e); // status 0 = sin conexión
  }

  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    logger.warn('api', res.status, path, data);
    throw new ApiError(res.status, data?.message ?? res.statusText, data);
  }
  return data as T;
}

export const apiClient = {
  get: <T>(p: string, o?: Options) => request<T>(p, { ...o, method: 'GET' }),
  post: <T>(p: string, body?: unknown, o?: Options) => request<T>(p, { ...o, method: 'POST', body }),
  patch: <T>(p: string, body?: unknown, o?: Options) => request<T>(p, { ...o, method: 'PATCH', body }),
  delete: <T>(p: string, o?: Options) => request<T>(p, { ...o, method: 'DELETE' }),
};
