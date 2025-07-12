import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    drawerOpen: false,
};

const app = createSlice({
    name: 'app',
    initialState,
    reducers: {
        toggleDrawer: (state) => {
            state.drawerOpen = !state.drawerOpen;
        },
    },
});

export const { toggleDrawer } = app.actions;
export default app.reducer;
