// services/apiClient.js

import axios from 'axios';

/**
 * Centralized API Client
 */

const BASE_URL = 'http://localhost:5000/api';

/* =======================
   TOKEN HELPERS
======================= */

const getAccessToken = () => localStorage.getItem('authToken');
// const getRefreshToken = () => localStorage.getItem('refreshToken'); // not used

const setAccessToken = (token) => localStorage.setItem('authToken', token);

const clearTokens = () => {
	localStorage.removeItem('authToken');
	// localStorage.removeItem('refreshToken'); // not used
};

/* =======================
   AXIOS INSTANCE
======================= */

export const apiClient = axios.create({
	baseURL: BASE_URL,
	// timeout: 10000,
	headers: {
		'Content-Type': 'application/json',
	},
});

/* =======================
   REQUEST INTERCEPTOR
======================= */

apiClient.interceptors.request.use(
	(config) => {
		const token = getAccessToken();

		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}

		return config;
	},
	(error) => Promise.reject(error)
);

/* =======================
   RESPONSE INTERCEPTOR
======================= */

apiClient.interceptors.response.use(
	(response) => response,
	async (error) => {
		// If 401 Unauthorized → simply clear token and reject
		if (error.response?.status === 401) {
			clearTokens();
			// optionally: redirect to login page
			// window.location.href = '/login';
		}

		return Promise.reject(error);
	}
);

// ============================================

// Example usage in a component:

/*
import { useAuth } from '../hooks/useAuth';
import { useNotification } from '../hooks/useNotification';

const LoginPage = () => {
  const { login, loading } = useAuth();
  const { showSuccess, showError } = useNotification();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const result = await login({ email, password });
    
    if (result.success) {
      showSuccess('Login successful!');
      // Redirect to dashboard
      navigate('/dashboard');
    } else {
      showError(result.error || 'Login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
};
*/
