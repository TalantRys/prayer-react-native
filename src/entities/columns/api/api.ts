import { baseApi, Desks, FindDesksResponseDto } from '@shared/api';
import { API_PATHS } from '@shared/constants';

export const columnsApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getMyDesk: builder.query<Desks, void>({
      query: () => API_PATHS.desks.my,
    }),
    getDesk: builder.query<FindDesksResponseDto, Desks['id']>({
      query: id => ({
        url: API_PATHS.desks.columns(id).concat('?limit=3'),
      }),
    }),
  }),
});

export const { useGetMyDeskQuery, useGetDeskQuery } = columnsApi;
