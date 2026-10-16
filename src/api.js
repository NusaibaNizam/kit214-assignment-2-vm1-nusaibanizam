const API_URL = import.meta.env.VITE_API_URL;

// Calls the Management API (VM3). Adds the login token if there is one,
// and turns any error response into an Error carrying the API's own message.
export async function api(path, { method = 'GET', body } = {}) {
    const headers = {};
    const token = localStorage.getItem('token');
    if (token) headers.Authorization = `Bearer ${token}`;
    if (body !== undefined) headers['Content-Type'] = 'application/json';

    const response = await fetch(`${API_URL}${path}`, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined
    });

    if (response.status === 204) return null;
    const data = await response.json().catch(() => null);
    if (!response.ok) throw new Error(data?.error ?? `Request failed (${response.status})`);
    return data;
}