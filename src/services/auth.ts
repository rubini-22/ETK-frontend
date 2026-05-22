import { api } from './api';

// SECURITY: API base URL from env — never hardcode
export const authService = {
  login: (payload: { email: string; password: string }) => api.post('/auth/login', payload),
  logout: () => api.post('/auth/logout'),
};
