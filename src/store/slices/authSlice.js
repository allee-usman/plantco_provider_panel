// src/store/slices/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authService } from '../../services/authServices';

/**
 * Check auth on app load
 */
export const checkAuth = createAsyncThunk(
	'auth/checkAuth',
	async (_, { rejectWithValue }) => {
		try {
			const token = localStorage.getItem('authToken');
			if (!token) {
				return rejectWithValue('No token found');
			}
			const { user } = await authService.getCurrentUser();
			// console.log('CheckAuth retuened user: ', user);
			return user;
		} catch (err) {
			localStorage.removeItem('authToken');
			return rejectWithValue(err.response?.data || 'Unauthorized');
		}
	}
);

/**
 * Login
 */
export const login = createAsyncThunk(
	'auth/login',
	async (credentials, { rejectWithValue }) => {
		try {
			const { user, token } = await authService.login(credentials);
			localStorage.setItem('authToken', token);
			return user;
		} catch (err) {
			return rejectWithValue(err.response?.data || 'Login failed');
		}
	}
);

/**
 * Logout
 */
export const logout = createAsyncThunk('auth/logout', async () => {
	try {
		await authService.logout();
	} catch (err) {
		console.error('Logout error:', err);
	} finally {
		localStorage.removeItem('authToken');
	}
});

const authSlice = createSlice({
	name: 'auth',
	initialState: {
		user: null,
		loading: true,
		isAuthenticated: false,
		error: null,
	},
	reducers: {
		updateUser(state, action) {
			if (state.user) {
				// Deep merge for nested updates
				if (action.payload.serviceProviderProfile) {
					state.user.serviceProviderProfile = {
						...state.user.serviceProviderProfile,
						...action.payload.serviceProviderProfile,
					};
				}
				// Merge root level fields
				state.user = {
					...state.user,
					...action.payload,
				};
			}
		},
		clearError(state) {
			state.error = null;
		},
	},
	extraReducers: (builder) => {
		builder
			// Check auth
			.addCase(checkAuth.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(checkAuth.fulfilled, (state, action) => {
				state.user = action.payload;
				state.isAuthenticated = true;
				state.loading = false;
				state.error = null;
			})
			.addCase(checkAuth.rejected, (state, action) => {
				state.user = null;
				state.isAuthenticated = false;
				state.loading = false;
				state.error = action.payload;
			})
			// Login
			.addCase(login.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(login.fulfilled, (state, action) => {
				state.user = action.payload;
				state.isAuthenticated = true;
				state.loading = false;
				state.error = null;
			})
			.addCase(login.rejected, (state, action) => {
				state.user = null;
				state.isAuthenticated = false;
				state.error = action.payload;
				state.loading = false;
			})
			// Logout
			.addCase(logout.pending, (state) => {
				state.loading = true;
			})
			.addCase(logout.fulfilled, (state) => {
				state.user = null;
				state.isAuthenticated = false;
				state.loading = false;
				state.error = null;
			})
			.addCase(logout.rejected, (state) => {
				// Even if logout fails on server, clear local state
				state.user = null;
				state.isAuthenticated = false;
				state.loading = false;
			});
	},
});

export const { updateUser, clearError } = authSlice.actions;
export default authSlice.reducer;
