import {
  baseApi,
  Columns,
  ColumnsDto,
  Desks,
  FindColumnsResponseDto,
  LimitArgs,
} from '@shared/api';
import { API_PATHS } from '@shared/constants';

type GetColumnsByDeskArgs = LimitArgs & { id: Desks['id'] };

export const columnsApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getColumnsByDesk: builder.query<
      FindColumnsResponseDto,
      GetColumnsByDeskArgs
    >({
      providesTags: ['Columns'],
      query: ({ id, limit = 100, afterCursor }) => {
        let query = API_PATHS.desks.columns(id).concat(`?limit=${limit}`);
        afterCursor && query.concat(`&afterCursor=${afterCursor}`);

        return query;
      },
    }),
    addNewColumn: builder.mutation<Columns, ColumnsDto>({
      invalidatesTags: ['Columns'],
      query: body => ({
        url: API_PATHS.columns.list,
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const { useGetColumnsByDeskQuery, useAddNewColumnMutation } = columnsApi;
