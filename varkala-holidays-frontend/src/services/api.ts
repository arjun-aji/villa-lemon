import { API_BASE_URL } from "@/config/env";

export class ApiError extends Error {
  statusCode: number;
  isCorsOrNetwork: boolean;

  constructor(message: string, statusCode = 0, isCorsOrNetwork = false) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.isCorsOrNetwork = isCorsOrNetwork;
  }
}

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

const memoryCache = new Map<string, CacheEntry<unknown>>();
const inflightRequests = new Map<string, Promise<unknown>>();

const DEFAULT_CACHE_TTL_MS = 2 * 60 * 1000; // 2 minutes client-side cache

export function buildApiUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return API_BASE_URL ? `${API_BASE_URL}${normalizedPath}` : normalizedPath;
}

export async function apiGet<T>(
  path: string,
  options: { cacheTtlMs?: number; skipCache?: boolean; signal?: AbortSignal } = {}
): Promise<T> {
  const url = buildApiUrl(path);
  const ttl = options.cacheTtlMs ?? DEFAULT_CACHE_TTL_MS;

  if (!options.skipCache && ttl > 0) {
    const cached = memoryCache.get(url);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data as T;
    }
  }

  const inflight = inflightRequests.get(url);
  if (inflight && !options.skipCache) {
    return inflight as Promise<T>;
  }

  const requestPromise = (async () => {
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal: options.signal,
      });

      if (!response.ok) {
        let errMessage = `API request failed with status ${response.status}`;
        try {
          const errJson = await response.json();
          if (errJson?.message) errMessage = errJson.message;
        } catch {
          // ignore non-JSON error bodies
        }
        throw new ApiError(errMessage, response.status, false);
      }

      const json = (await response.json()) as T;
      if (ttl > 0) {
        memoryCache.set(url, { data: json, expiresAt: Date.now() + ttl });
      }
      return json;
    } catch (error) {
      if (error instanceof ApiError) throw error;
      if (error instanceof DOMException && error.name === "AbortError") {
        throw error;
      }
      throw new ApiError(
        "Unable to reach the Varkala Holidays API. Please check your connection or CORS configuration.",
        0,
        true
      );
    } finally {
      inflightRequests.delete(url);
    }
  })();

  if (!options.skipCache) {
    inflightRequests.set(url, requestPromise);
  }

  return requestPromise;
}

export async function apiPost<TResponse, TBody = unknown>(
  path: string,
  body: TBody
): Promise<TResponse> {
  const url = buildApiUrl(path);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    const json = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new ApiError(
        (json as { message?: string })?.message || `Submission failed (${response.status})`,
        response.status,
        false
      );
    }

    return json as TResponse;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(
      "Could not connect to the enquiry service. Please try again or reach out via WhatsApp.",
      0,
      true
    );
  }
}

export function clearApiCache(): void {
  memoryCache.clear();
}
