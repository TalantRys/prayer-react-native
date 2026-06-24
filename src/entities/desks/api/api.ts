import { baseApi, Desks, FindDesksResponseDto, LimitArgs } from '@shared/api';
import { API_PATHS } from '@shared/constants';

export const columnsApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getMyDesk: builder.query<Desks, void>({
      query: () => API_PATHS.desks.my,
    }),
    getDesks: builder.query<FindDesksResponseDto, LimitArgs>({
      query: ({ limit = 100, afterCursor }) => {
        let query = API_PATHS.desks.list.concat(`?limit=${limit}`);
        afterCursor && query.concat(`&afterCursor=${afterCursor}`);

        return query;
      },
    }),
  }),
});

export const { useGetMyDeskQuery, useGetDesksQuery } = columnsApi;
