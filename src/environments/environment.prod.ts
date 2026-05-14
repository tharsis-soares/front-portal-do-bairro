export const environment = {
  production: true,
  apiUrl: 'https://api.guiadaferrugem.com.br/api/v1',
  supabaseUrl: 'https://vyhvajlghlbrvyrojjzj.supabase.co',
  supabaseKey: 'sb_publishable_S7GpuuZ4smJjvV3IkAORtw_Vyb3Ff36',
  analyticsEnabled: true,
  cacheConfig: {
    beaches: {
      ttl: 10 * 60 * 1000, // 10 minutes
    },
    banners: {
      ttl: 30 * 60 * 1000, // 30 minutes
    },
    categories: {
      ttl: 60 * 60 * 1000, // 60 minutes
    },
  },
};
