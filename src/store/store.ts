import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux';

// reducers
import appReducer from "./reducers/app";
import authReducer from "./reducers/auth";

// apis
import aiApi from '../services/ai';
import authApi from '../services/auth';
import quizApi from '../services/quiz';
import answerApi from '../services/answer';
import summaryApi from '../services/summary';
import questionApi from '../services/question';
import { setupListeners } from '@reduxjs/toolkit/query';

export const store = configureStore({
    reducer: {
        app: appReducer,
        auth: authReducer,
        [authApi.reducerPath]: authApi.reducer,
        [quizApi.reducerPath]: quizApi.reducer,
        [questionApi.reducerPath]: questionApi.reducer,
        [answerApi.reducerPath]: answerApi.reducer,
        [summaryApi.reducerPath]: summaryApi.reducer,
        [aiApi.reducerPath]: aiApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(
            authApi.middleware,
            quizApi.middleware,
            questionApi.middleware,
            answerApi.middleware,
            summaryApi.middleware,
            aiApi.middleware
        ),
});

setupListeners(store.dispatch);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export default store;
