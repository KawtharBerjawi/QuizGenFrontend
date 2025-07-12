import { axiosBaseQuery } from '../utils/axios';
import { createApi } from '@reduxjs/toolkit/query/react';
import type { BaseEntityFields, MessageResponse } from '../types/_general';

export interface LoggedInUser extends BaseEntityFields {
    role: 'instructor' | 'student';
    userName: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    password: string;
    isActivated: boolean;
    isVerified: boolean;
    passwordResetToken: string | null;
    passwordResetExpiry: Date | null;
    emailVerificationToken: string | null;
    emailVerificationExpiry: Date | null;
}

export interface RegisterObject {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber?: string;
    password: string;
}

export interface LoginObject {
    email: string | null;
    password: string | null;
}

export interface ForgetPasswordObject {
    email: string | null;
}

export interface ResetPasswordObject {
    token: string | null;
    password: string | null;
    confirmPassword: string | null;
}

export interface EmailVerificationObject {
    email: string | null;
}

export interface VerifyEmailObject {
    token: string | null;
}

export interface UpdatePasswordObject {
    oldPassword: string | null;
    newPassword: string | null;
    confirmPassword: string | null;
}

export interface UpdateUserInfoObject {
    email: string | null;
    firstName: string | null;
    lastName: string | null;
    phoneNumber: string | null;
}

const authApi = createApi({
    reducerPath: 'authApi',
    baseQuery: axiosBaseQuery(),
    tagTypes: ['loggedUser'],
    endpoints: (builder) => ({
        login: builder.mutation<MessageResponse, LoginObject>({
            query: (data) => ({
                url: '/auth/login',
                method: 'POST',
                data,
            }),
            invalidatesTags: ['loggedUser'],
        }),

        register: builder.mutation<MessageResponse, RegisterObject>({
            query: (data) => ({
                url: '/auth/register',
                method: 'POST',
                data,
            }),
        }),

        logout: builder.query<MessageResponse, undefined>({
            query: () => ({
                url: '/auth/logout',
                method: 'GET',
            }),
        }),

        loggedUser: builder.query<LoggedInUser, undefined>({
            query: () => ({
                url: '/auth/loggedUser',
                method: 'GET',
            }),
            providesTags: ['loggedUser'],
        }),

        forgetPassword: builder.mutation<MessageResponse, ForgetPasswordObject>({
            query: (data) => ({
                url: '/auth/forgetPassword',
                method: 'PUT',
                data,
            }),
        }),

        emailVerification: builder.query<MessageResponse, EmailVerificationObject>({
            query: (data) => ({
                url: '/auth/emailVerification',
                method: 'GET',
                data,
            }),
        }),

        resetPassword: builder.mutation<MessageResponse, ResetPasswordObject>({
            query: ({ token, ...data }) => ({
                url: `/auth/resetPassword/${token}`,
                method: 'PUT',
                data,
            }),
        }),

        verifyEmail: builder.mutation<MessageResponse, VerifyEmailObject>({
            query: ({ token }) => ({
                url: `/auth/emailVerification/${token}`,
                method: 'PUT',
            }),
        }),

        updatePassword: builder.mutation<MessageResponse, UpdatePasswordObject>({
            query: (data) => ({
                url: '/auth/password',
                method: 'PUT',
                data,
            }),
            invalidatesTags: ['loggedUser'],
        }),

        updateInformation: builder.mutation<MessageResponse, UpdateUserInfoObject>({
            query: (data) => ({
                url: '/auth/accountInformation',
                method: 'PUT',
                data,
            }),
            invalidatesTags: ['loggedUser'],
        }),
    }),
});

export const {
    useLoginMutation,
    useLazyLogoutQuery,
    useLoggedUserQuery,
    useEmailVerificationQuery,
    useResetPasswordMutation,
    useVerifyEmailMutation,
    useUpdatePasswordMutation,
    useUpdateInformationMutation,
    useRegisterMutation,
    useForgetPasswordMutation
} = authApi;

export default authApi;