import { Columns, Desks, Prayers } from '@shared/api';

export const API_PATHS = {
  auth: {
    signIn: '/auth/sign-in',
    signUp: '/auth/sign-up',
  },
  desks: {
    list: '/desks',
    my: '/desks/my',
    columns: (deskId: Desks['id']) => `/desks/${deskId}/columns`,
  },
  columns: {
    list: '/columns',
    byId: (columnId: Columns['id']) => `/columns/${columnId}`,
    prayers: (columnId: Columns['id']) => `/columns/${columnId}/prayers`,
  },
  prayers: {
    list: '/prayers',
    subscribed: '/subscribed-prayers',
    byId: (prayerId: Prayers['id']) => `/prayers/${prayerId}`,
    subscribe: (prayerId: Prayers['id']) => `/prayers/${prayerId}/subscribe`,
    complete: (prayerId: Prayers['id']) => `/prayers/${prayerId}/complete`,
    do: (prayerId: Prayers['id']) => `/prayers/${prayerId}/do`,
  },
  comments: {
    list: (prayerId: Prayers['id']) => `/prayers/${prayerId}/comments`,
  },
} as const;