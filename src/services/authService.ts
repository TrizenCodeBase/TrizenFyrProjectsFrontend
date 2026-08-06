import axios from 'axios';
import { resolveApiBaseUrl } from '@/lib/apiBaseUrl';

const API_BASE_URL = resolveApiBaseUrl(import.meta.env.VITE_API_URL);

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'faculty' | 'student';
  avatar?: string;
  isActive: boolean;
  lastLogin?: string;
  createdAt?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  course: string;
  college?: string;
  password: string;
  role?: 'admin' | 'faculty' | 'student';
}

class AuthService {
  // Get user-friendly error message
  private getErrorMessage(error: unknown, action: 'login' | 'registration'): string {
    const axiosError = error as {
      response?: {
        status?: number;
        data?: {
          message?: string;
          errors?: Array<{ msg?: string }>;
        };
      };
      code?: string;
      message?: string;
    };
    
    const status = axiosError.response?.status;
    const serverMessage = axiosError.response?.data?.message;
    const validationErrors = axiosError.response?.data?.errors;

    // Handle validation errors
    if (validationErrors && Array.isArray(validationErrors)) {
      const firstError = validationErrors[0];
      if (firstError.msg) {
        return firstError.msg;
      }
    }

    // Handle specific server messages
    if (serverMessage) {
      // Map common server messages to user-friendly ones
      const messageMap: { [key: string]: string } = {
        'User already exists': 'An account with this email already exists. Please try logging in instead.',
        'Invalid credentials': 'The email or password you entered is incorrect. Please check and try again.',
        'User not found': 'No account found with this email address. Please check your email or sign up for a new account.',
        'Invalid email format': 'Please enter a valid email address.',
        'Password too short': 'Password must be at least 6 characters long.',
        'Password too weak': 'Password is too weak. Please use a stronger password with letters, numbers, and symbols.',
        'Email already registered': 'This email is already registered. Please try logging in instead.',
        'Invalid password': 'The password you entered is incorrect.',
        'Account not activated': 'Your account is not activated. Please check your email for activation instructions.',
        'Account suspended': 'Your account has been suspended. Please contact support for assistance.',
        'Too many login attempts': 'Too many failed login attempts. Please wait a few minutes before trying again.',
        'Network error': 'Unable to connect to the server. Please check your internet connection and try again.',
        'Server error': 'Something went wrong on our end. Please try again in a few moments.',
        'Invalid token': 'Your session has expired. Please log in again.',
        'Token expired': 'Your session has expired. Please log in again.',
      };

      return messageMap[serverMessage] || serverMessage;
    }

    // Handle HTTP status codes
    switch (status) {
      case 400:
        return action === 'login' 
          ? 'Please check your email and password and try again.'
          : 'Please check all the information you entered and try again.';
      case 401:
        return action === 'login'
          ? 'The email or password you entered is incorrect. Please check and try again.'
          : 'Authentication failed. Please try again.';
      case 403:
        return 'Access denied. Your account may not have permission to perform this action.';
      case 404:
        return action === 'login'
          ? 'No account found with this email address. Please check your email or sign up for a new account.'
          : 'The requested service is not available. Please try again later.';
      case 409:
        return 'An account with this email already exists. Please try logging in instead.';
      case 422:
        return 'Please check all the information you entered and try again.';
      case 429:
        return 'Too many attempts. Please wait a few minutes before trying again.';
      case 500:
        return 'Something went wrong on our end. Please try again in a few moments.';
      case 503:
        return 'Our service is temporarily unavailable. Please try again later.';
      default:
        if (axiosError.code === 'NETWORK_ERROR' || axiosError.message?.includes('Network Error')) {
          return 'Unable to connect to the server. Please check your internet connection and try again.';
        }
        return action === 'login'
          ? 'Unable to sign in. Please check your credentials and try again.'
          : 'Unable to create your account. Please try again.';
    }
  }

  // Register user
  async register(userData: RegisterData): Promise<AuthResponse> {
    try {
      const response = await api.post('/auth/register', userData);
      const { data } = response.data;
      
      // Store token and user data in both localStorage and sessionStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      sessionStorage.setItem('token', data.token);
      sessionStorage.setItem('user', JSON.stringify(data.user));
      
      return response.data;
    } catch (error: unknown) {
      const errorMessage = this.getErrorMessage(error, 'registration');
      throw new Error(errorMessage);
    }
  }

  // Login user
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await api.post('/auth/login', credentials);
      const { data } = response.data;
      
      // Store token and user data in both localStorage and sessionStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      sessionStorage.setItem('token', data.token);
      sessionStorage.setItem('user', JSON.stringify(data.user));
      
      return response.data;
    } catch (error: unknown) {
      const errorMessage = this.getErrorMessage(error, 'login');
      throw new Error(errorMessage);
    }
  }

  // Logout user
  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      // Even if logout fails on server, clear local storage
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('user');
    }
  }

  // Get current user
  async getCurrentUser(): Promise<User> {
    try {
      const response = await api.get('/auth/me');
      return response.data.data.user;
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: { message?: string } } };
      throw new Error(axiosError.response?.data?.message || 'Failed to get user data');
    }
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    return !!token;
  }

  // Get stored user data
  getStoredUser(): User | null {
    const userStr = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (userStr) {
      try {
        const parsed = JSON.parse(userStr);
        // Discard data written by an older/incompatible user shape
        if (!parsed || typeof parsed !== 'object' || !parsed.email) {
          localStorage.removeItem('user');
          sessionStorage.removeItem('user');
          return null;
        }
        return parsed;
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('user');
        sessionStorage.removeItem('user');
        return null;
      }
    }
    return null;
  }

  // Get stored token
  getToken(): string | null {
    return localStorage.getItem('token') || sessionStorage.getItem('token');
  }
}

export default new AuthService();
