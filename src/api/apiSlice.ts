import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface TestApi {
    name: string;
}

export const apiSlice = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
    endpoints: (builder) => ({
        getPortfolio: builder.query<TestApi, void>({
            query: () => "/dashboard",
        }),
    }),
});

export const { useGetPortfolioQuery } = apiSlice;
