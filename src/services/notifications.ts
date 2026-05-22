import { api } from './api';

// SECURITY: API base URL from env — never hardcode
export const notificationsService = {
  list: () => api.get('/notifications'),
};
