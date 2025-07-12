import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '../utils/axios';
import type { BaseEntityFields, MessageResponse } from '../types/_general';
import type { Question } from './question';

export interface Quiz extends BaseEntityFields {
    title: string;
    description: string | null;
    isActive: boolean;
    instructorId: string;
    questions: Question[]
}

export interface CreateQuizObject {
    title: string;
    description?: string;
    isActive?: boolean;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface UpdateQuizObject extends Partial<CreateQuizObject> { }

const quizApi = createApi({
    reducerPath: 'quizApi',
    baseQuery: axiosBaseQuery(),
    tagTypes: ['Quiz'],
    endpoints: (builder) => ({
        createQuiz: builder.mutation<{ data: Quiz }, CreateQuizObject>({
            query: (data) => ({
                url: '/quizzes',
                method: 'POST',
                data,
            }),
            invalidatesTags: ['Quiz'],
        }),

        getAllQuizzes: builder.query<{ data: Quiz[] }, void>({
            query: () => ({
                url: '/quizzes',
                method: 'GET',
            }),
            providesTags: ['Quiz'],
        }),

        getQuiz: builder.query<{ data: Quiz }, string>({
            query: (quizId) => ({
                url: `/quizzes/${quizId}`,
                method: 'GET',
            }),
            providesTags: (result) => [{ type: 'Quiz', id: result?.data.id }],
        }),

        updateQuiz: builder.mutation<Quiz, { id: string; data: UpdateQuizObject }>({
            query: ({ id, data }) => ({
                url: `/quizzes/${id}`,
                method: 'PUT',
                data,
            }),
            invalidatesTags: (result) => [{ type: 'Quiz', id: result?.id }],
        }),

        deleteQuiz: builder.mutation<MessageResponse, string>({
            query: (id) => ({
                url: `/quizzes/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Quiz'],
        }),
    }),
});

export const {
    useCreateQuizMutation,
    useGetAllQuizzesQuery,
    useGetQuizQuery,
    useUpdateQuizMutation,
    useDeleteQuizMutation,
} = quizApi;

export default quizApi;