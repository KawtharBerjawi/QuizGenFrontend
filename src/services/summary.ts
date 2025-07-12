// src/api/summaryApi.ts
import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../utils/axios";
import type { BaseEntityFields } from "../types/_general";

export interface Summary extends BaseEntityFields {
     correctAnswers: number;
     totalQuestions: number;
     scorePercentage: number;
     timeTakenSeconds: number;
     quizId: string;
     studentId: string;
     feedbackMessage: string;
}

export interface SubmitQuizObject {
     quizId: string;
     answers: {
          questionId: string;
          answerId: string;
     }[];
}

const summaryApi = createApi({
     reducerPath: "summaryApi",
     baseQuery: axiosBaseQuery(),
     tagTypes: ["Summary"],
     endpoints: (builder) => ({
          submitQuiz: builder.mutation<Summary, SubmitQuizObject>({
               query: ({ quizId, ...data }) => ({
                    url: `/submit/${quizId}`,
                    method: "POST",
                    data,
               }),
               invalidatesTags: ["Summary"],
          }),

          getQuizSummaries: builder.query<{ data: Summary[] }, string>({
               query: (quizId) => ({
                    url: `/quizzes/${quizId}/summaries`,
                    method: "GET",
               }),
               providesTags: ["Summary"],
          }),

          getUserSummaries: builder.query<{ data: Summary[] }, void>({
               query: () => ({
                    url: "/users/summaries",
                    method: "GET",
               }),
               providesTags: ["Summary"],
          }),
     }),
});

export const { useSubmitQuizMutation, useGetQuizSummariesQuery, useGetUserSummariesQuery } = summaryApi;

export default summaryApi;
