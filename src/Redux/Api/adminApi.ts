import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
// Define a service using a base URL and expected endpoint
export const adminApi = createApi({
  reducerPath: 'adminApi',
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_BACKEND_URL,credentials:"include" }),
  endpoints: (build) => ({
    allStamps:build.query<StampResponse,void>({
      query: () => "/api/v1/admin/getallstamp"
    }),
  }),
})

export const { useAllStampsQuery } = adminApi;
export default adminApi