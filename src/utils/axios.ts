import { API_URL } from "../constants/env";
import { enqueueSnackbar } from "notistack";
import type { BaseQueryFn } from "@reduxjs/toolkit/query/react";
import axios, { AxiosError, type AxiosRequestConfig } from "axios";

type AxiosBaseQueryArgs = {
     url: string;
     signal?: AbortSignal;
     method: AxiosRequestConfig["method"];
     data?: AxiosRequestConfig["data"];
     params?: AxiosRequestConfig["params"];
     headers?: AxiosRequestConfig["headers"];
     responseType?: AxiosRequestConfig["responseType"];
};

export const axiosBaseQuery =
     ({ baseUrl }: { baseUrl: string } = { baseUrl: API_URL }): BaseQueryFn<AxiosBaseQueryArgs, unknown, unknown> =>
     async (args, api) => {
          try {
               const result = await axios({
                    url: baseUrl + args.url,
                    method: args.method,
                    data: args.data,
                    params: args.params,
                    headers: args.headers,
                    responseType: args.responseType,
                    signal: api.signal || args.signal,
                    withCredentials: true,
               });

               if (result.data?.message && args.method?.toUpperCase() !== "GET") {
                    const message: string = result.data?.message;
                    enqueueSnackbar({ variant: "success", message });
               }

               return { data: result.data };
          } catch (axiosError) {
               const err = axiosError as AxiosError;

               if (err.response) {
                    const errData = err.response.data as unknown as { message?: string };
                    enqueueSnackbar({ variant: "error", message: errData?.message || err.message });
                    return {
                         error: { status: err.response.status, data: err.response.data },
                    };
               }

               enqueueSnackbar({ variant: "error", message: err.message });
               return { error: { status: 500, data: err.message } };
          }
     };
