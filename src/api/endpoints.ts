export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
  },
  MATCHES: {
    LIST: '/matches',
    DETAIL: (id: string) => `/matches/${id}`,
  },
  VENUES: {
    LIST: '/venues',
  },
  TOURNAMENTS: {
    LIST: '/tournaments',
  },
};
