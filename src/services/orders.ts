import { api } from './api';

// SECURITY: API base URL from env — never hardcode
export const ordersService = {
  list: () => api.get('/orders'),
  create: (payload: unknown) => api.post('/orders', payload),
};
