import { api } from './api';

// SECURITY: API base URL from env — never hardcode
export const analyticsService = {
  overview: () => api.get('/analytics/overview'),
};
