import { api } from './api';

// SECURITY: API base URL from env — never hardcode
export const paymentsService = {
  verify: (payload: unknown) => api.post('/payments/verify', payload),
};
