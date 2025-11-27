import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseURI = 'http://localhost:8080';

export const apiSlice = createApi({
    baseQuery: fetchBaseQuery({ baseUrl: baseURI }),
    tagTypes: ['categories', 'transaction'],
    endpoints: builder => ({

        // GET categories
        getCategories: builder.query({
            query: () => '/api/categories',
            providesTags: ['categories']
        }),

        // GET labels: should return pure array of transactions
        getLabels: builder.query({
            query: () => '/api/labels',
            transformResponse: (response) => {
                // ✨ ensure array return hota hai
                return Array.isArray(response) ? response : response.data;
            },
            providesTags: ['transaction']
        }),

        // ADD transaction
        addTransaction: builder.mutation({
            query: (newTransaction) => ({
                url: '/api/transaction',
                method: 'POST',
                body: newTransaction
            }),
            invalidatesTags: ['transaction']
        }),

        // DELETE transaction (FINAL FIX)
        deleteTransaction: builder.mutation({
            query: (id) => ({
                url: `/api/transaction/${id}`,
                method: 'DELETE'
            }),
            invalidatesTags: ['transaction']
        }),
    })
});

export default apiSlice;
