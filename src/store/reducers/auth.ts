import { createSlice } from '@reduxjs/toolkit';
import type { LoggedInUser } from '../../services/auth';

const authSlice = createSlice({
    name: 'auth',
    initialState: null as LoggedInUser | null,
    reducers: {
        setLoggedInUser(_state, { payload }: { payload: LoggedInUser | undefined }) {
            return payload || null;
        },
    },
});

export const { setLoggedInUser } = authSlice.actions;
export default authSlice.reducer;
