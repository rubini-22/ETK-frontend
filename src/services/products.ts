import { api } from './api';

// SECURITY: API base URL from env — never hardcode
export const productsService = {
  list: () => api.get('/products'),
  detail: (slug: string) => api.get(`/products/${slug}`),
};
