// authSlice.js
// redux slice to handle login state for admin panel

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

// this function actually calls the backend login api
export const loginAdmin = createAsyncThunk('auth/loginAdmin', async (credentials, thunkAPI) => {
  try {
    const res = await api.post('/auth/login', credentials);
    // saving token in localstorage so user stays logged in after refresh
    localStorage.setItem('adminToken', res.data.token);
    return res.data;
  } catch (error) {
    console.log('login error ->', error);
    // if backend sends error message use that, otherwise show generic msg
    if (error.response && error.response.data && error.response.data.message) {
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
    return thunkAPI.rejectWithValue('login failed, try again');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: localStorage.getItem('adminToken') || null,
    isAuthenticated: localStorage.getItem('adminToken') ? true : false,
    isLoading: false,
    error: null
  },
  reducers: {
    // just clears everything when user clicks logout button
    logout: (state) => {
      localStorage.removeItem('adminToken');
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAdmin.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.token = action.payload.token;
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
