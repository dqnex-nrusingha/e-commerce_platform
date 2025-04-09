import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
// Define a service using a base URL and expected endpoint
export const adminApi = createApi({
  reducerPath: 'adminApi',
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_BACKEND_URL,credentials:"include" }),
  endpoints: (build) => ({
    allStamps:build.query<StampResponse,void>({
      query: () => "/api/v1/admin/getallstamp"
    }),

    deleteStamp:build.mutation<StampResponse,String>({
      query: (id) => ({
      url:  `/api/v1/admin/deleteStamp/${id}`,
      method: 'DELETE',
      }),
    }),
  }),
})

export const { useAllStampsQuery,useDeleteStampMutation } = adminApi;
export default adminApi

