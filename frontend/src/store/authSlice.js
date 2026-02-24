import { createSlice } from '@reduxjs/toolkit';

const getUserFromStorage = () => {
    try {
        const item = localStorage.getItem('user');
        return item && item !== 'undefined' ? JSON.parse(item) : null;
    } catch (error) {
        return null;
    }
};

const getTokenFromStorage = () => {
    const item = localStorage.getItem('token');
    return item && item !== 'undefined' ? item : null;
};

const initialState = {
    user: getUserFromStorage(),
    token: getTokenFromStorage(),
    isAuthenticated: !!getTokenFromStorage(),
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess: (state, action) => {
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.isAuthenticated = true;
            localStorage.setItem('token', action.payload.token);
            localStorage.setItem('user', JSON.stringify(action.payload.user));
        },
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        },
        updateUser: (state, action) => {
            state.user = { ...state.user, ...action.payload };
            localStorage.setItem('user', JSON.stringify(state.user));
        }
    }
});

export const { loginSuccess, logout, updateUser } = authSlice.actions;
export default authSlice.reducer;
