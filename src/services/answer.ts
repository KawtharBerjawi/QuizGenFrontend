// src/api/answerApi.ts
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '../utils/axios';
import type { BaseEntityFields } from '../types/_general';

export interface Answer extends BaseEntityFields {
    text: string;
    isCorrect: boolean;
    questionId: string;
}

export interface CreateAnswerObject {
    text: string;
    isCorrect: boolean;
    questionId: string;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface UpdateAnswerObject extends Partial<CreateAnswerObject> { }

const answerApi = createApi({
    reducerPath: 'answerApi',
    baseQuery: axiosBaseQuery(),
    tagTypes: ['Answer'],
    endpoints: (builder) => ({
        createAnswer: builder.mutation<Answer, CreateAnswerObject>({
            query: ({ questionId, ...data }) => ({
                url: `/quizzes/questions/${questionId}/answers`,
                method: 'POST',
                data,
            }),
            invalidatesTags: ['Answer'],
        }),

        updateAnswer: builder.mutation<Answer, { id: string; data: UpdateAnswerObject }>({
            query: ({ id, data }) => ({
                url: `/quizzes/answers/${id}`,
                method: 'PUT',
                data,
            }),
            invalidatesTags: (result) => [{ type: 'Answer', id: result?.id }],
        }),

        deleteAnswer: builder.mutation<void, string>({
            query: (id) => ({
                url: `/quizzes/answers/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Answer'],
        }),
    }),
});

export const {
    useCreateAnswerMutation,
    useUpdateAnswerMutation,
    useDeleteAnswerMutation,
} = answerApi;

export default answerApi;