import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '../utils/axios';
import type { Quiz } from './quiz';

const aiApi = createApi({
    reducerPath: 'aiApi',
    baseQuery: axiosBaseQuery(),
    endpoints: (builder) => ({
        createQuizWithAI: builder.mutation<Quiz, { text: string }>({
            query: ({ text }) => ({
                url: '/ai/quiz',
                method: 'POST',
                data: { text },
            }),
        }),
    }),
});

export const { useCreateQuizWithAIMutation } = aiApi;
export default aiApi;
