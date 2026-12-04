const API_BASE_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');
const SESSION_KEY = 'meal-booking-session';
const REMEMBER_KEY = 'meal-booking-remember';
const WORKSPACE_READ_TTL = 60_000;
const MAX_WORKSPACE_READS = 40;
const workspaceReads = new Map();
let workspaceToken;
export const SESSION_EXPIRED = 'meal-booking-session-expired';

export function invalidateWorkspaceReads() {
  workspaceReads.clear();
  workspaceToken = undefined;
}

function readJson(storage, key) {
  try {
    const value = storage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

export function getStoredSession() {
  return readJson(sessionStorage, SESSION_KEY) ?? readJson(localStorage, REMEMBER_KEY);
}

export function saveSession(session, remember) {
  clearSession();
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(remember ? REMEMBER_KEY : SESSION_KEY, JSON.stringify(session));
}

export function clearSession() {
  invalidateWorkspaceReads();
  sessionStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(REMEMBER_KEY);
}

function buildHeaders(options, token) {
  const headers = new Headers(options.headers ?? {});
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;

  // Let the browser set the multipart boundary for FormData uploads.
  if (options.body !== undefined && !isFormData && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) headers.set('Authorization', `Bearer ${token}`);
  return headers;
}

async function send(path, options, token) {
  try {
    return await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: buildHeaders(options, token),
    });
  } catch {
    throw new Error('Không thể kết nối đến Backend. Hãy kiểm tra Backend và PostgreSQL đã chạy chưa.');
  }
}

async function readError(response, token) {
  const contentType = response.headers.get('content-type') ?? '';
  const payload = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : await response.text().catch(() => '');
  if (response.status === 401 && token && token === getStoredSession()?.token) {
    clearSession();
    window.dispatchEvent(new Event(SESSION_EXPIRED));
  }
  if (response.status >= 500 && !contentType.includes('application/json')) {
    return 'Không thể kết nối đến Backend. Hãy kiểm tra Backend và PostgreSQL đã chạy chưa.';
  }
  return typeof payload === 'object' && payload?.message
    ? payload.message
    : (typeof payload === 'string' && payload.trim()
      ? payload
      : `Yêu cầu thất bại (HTTP ${response.status}).`);
}

async function requestData(path, options, token) {
  const response = await send(path, options, token);
  if (!response.ok) throw new Error(await readError(response, token));
  if (response.status === 204) return null;

  const contentType = response.headers.get('content-type') ?? '';
  if (contentType.includes('application/json')) return response.json();
  const text = await response.text();
  return text || null;
}

async function requestBlob(path, options, token) {
  const response = await send(path, options, token);
  if (!response.ok) throw new Error(await readError(response, token));
  return {
    blob: await response.blob(),
    headers: response.headers,
  };
}

export async function apiRequest(path, options = {}) {
  const token = getStoredSession()?.token;
  const method = (options.method ?? 'GET').toUpperCase();
  if (method === 'GET' || method === 'HEAD') return requestData(path, options, token);
  invalidateWorkspaceReads();
  try {
    return await requestData(path, options, token);
  } finally {
    if (getStoredSession()?.token === token) invalidateWorkspaceReads();
  }
}

export function apiBlobRequest(path, options = {}) {
  return requestBlob(path, options, getStoredSession()?.token);
}

function reuseWorkspaceRead(key, request, token) {
  if (workspaceToken !== token) {
    invalidateWorkspaceReads();
    workspaceToken = token;
  }
  if (!token) return request();

  const now = Date.now();
  const current = workspaceReads.get(key);
  if (current?.expiresAt > now) return current.promise;

  workspaceReads.delete(key);
  if (workspaceReads.size >= MAX_WORKSPACE_READS) {
    workspaceReads.delete(workspaceReads.keys().next().value);
  }
  const entry = { expiresAt: now + WORKSPACE_READ_TTL };
  entry.promise = request()
    .then(data => {
      entry.expiresAt = Date.now() + WORKSPACE_READ_TTL;
      return data;
    })
    .catch(error => {
      if (workspaceReads.get(key) === entry) workspaceReads.delete(key);
      throw error;
    });
  workspaceReads.set(key, entry);
  return entry.promise;
}

export function readWorkspaceData(path, { version = '', ...options } = {}) {
  const token = getStoredSession()?.token;
  return reuseWorkspaceRead(`json:${version}:${path}`, () => requestData(path, options, token), token);
}

export function readWorkspaceBlob(path) {
  const token = getStoredSession()?.token;
  return reuseWorkspaceRead(`blob:${path}`, () => requestBlob(path, {}, token), token);
}
