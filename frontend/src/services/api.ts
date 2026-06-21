const BASE_URL = 'http://localhost:8080';

async function req<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export const api = {
  login: (username: string, password: string) =>
    req('/login', { method: 'POST', body: JSON.stringify({ username, password }) }),

  getDrones: () => req('/drones'),
  updateDrone: (id: string, data: any) =>
    req(`/drones/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  getRequests: () => req('/requests'),
  createRequest: (data: any) =>
    req('/requests', { method: 'POST', body: JSON.stringify(data) }),
  updateRequest: (id: string, data: any) =>
    req(`/requests/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  getDeliveries: () => req('/deliveries'),
  createDelivery: (data: any) =>
    req('/deliveries', { method: 'POST', body: JSON.stringify(data) }),
  updateDelivery: (id: string, data: any) =>
    req(`/deliveries/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  getNotifications: (role: string, userId?: string) => {
    const params = new URLSearchParams({ role });
    if (userId) params.append('userId', userId);
    return req(`/notifications?${params}`);
  },
  markNotificationsRead: (userId?: string) =>
    req('/notifications/read', { method: 'PUT', body: JSON.stringify({ userId }) }),
};
