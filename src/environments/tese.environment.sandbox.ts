export const environment = {
  production: false,
  apiUrl: 'https://sandbox.guiadaferrugem.com.br',
  analyticsEnabled: false,
  cacheConfig: {
    beaches: { ttl: 5 * 60 * 1000 },
    banners: { ttl: 10 * 60 * 1000 },
    categories: { ttl: 30 * 60 * 1000 },
  },
};