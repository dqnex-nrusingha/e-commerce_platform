import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const adminApi = createApi({
  reducerPath: 'adminApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_BACKEND_URL,
    credentials: "include"
  }),
  keepUnusedDataFor: 0, // disables caching globally
  endpoints: (build) => ({
    allStamps: build.query<StampResponse, void>({
      query: () => "/api/v1/admin/getallstamp",
      keepUnusedDataFor: 0, // disable cache for this query
    }),
    singleStamps: build.query<SingleStampResponse, string>({
      query: (id) => `/api/v1/admin/getstamp/${id}`,
      keepUnusedDataFor: 0,
    }),
    deleteStamp: build.mutation<StampResponse, string>({
      query: (id) => ({
        url: `/api/v1/admin/deleteStamp/${id}`,
        method: 'DELETE',
      }),
    }),
    getAllCarousels: build.query<{Carousels:Carousel[]},void>({
      query: () => `api/v1/admin/getallcarousel`,
    }),
    deleteCarousel: build.mutation({
      query: (id) => ({
        url: `api/v1/admin/deletecarousel/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useAllStampsQuery,
  useDeleteStampMutation,
  useSingleStampsQuery,
  useGetAllCarouselsQuery,
  useDeleteCarouselMutation
} = adminApi;

export default adminApi;

