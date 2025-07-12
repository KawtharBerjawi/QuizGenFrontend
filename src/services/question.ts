// src/api/questionApi.ts
import type { Answer } from './answer';
import { axiosBaseQuery } from '../utils/axios';
import { createApi } from '@reduxjs/toolkit/query/react';
import type { BaseEntityFields } from '../types/_general';

export interface Question extends BaseEntityFields {
    answers: Answer[];
    text: string;
    quizId: string;
}

export interface CreateQuestionObject {
    text: string;
    quizId: string;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface UpdateQuestionObject extends Partial<CreateQuestionObject> { }

const questionApi = createApi({
    reducerPath: 'questionApi',
    baseQuery: axiosBaseQuery(),
    tagTypes: ['Question'],
    endpoints: (builder) => ({
        createQuestion: builder.mutation<{ data: Question }, CreateQuestionObject>({
            query: ({ quizId, ...data }) => ({
                url: `/quizzes/${quizId}/questions`,
                method: 'POST',
                data,
            }),
            invalidatesTags: ['Question'],
        }),

        updateQuestion: builder.mutation<Question, { id: string; data: UpdateQuestionObject }>({
            query: ({ id, data }) => ({
                url: `/quizzes/questions/${id}`,
                method: 'PUT',
                data,
            }),
            invalidatesTags: (result) => [{ type: 'Question', id: result?.id }],
        }),

        deleteQuestion: builder.mutation<void, string>({
            query: (id) => ({
                url: `/quizzes/questions/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Question'],
        }),
    }),
});

export const {
    useCreateQuestionMutation,
    useUpdateQuestionMutation,
    useDeleteQuestionMutation,
} = questionApi;

export default questionApi;