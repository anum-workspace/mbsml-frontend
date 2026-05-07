import api from './api';

// Mock implementation – replace with real API calls when backend ready
const USE_MOCK = false; // Set to false when backend is live

const mockDelay = () => new Promise((resolve) => setTimeout(resolve, 500));

// Mock user database
let mockUsers = [
  { id: '1', name: 'Admin User', email: 'admin@mbsml.org', role: 'admin', isVerified: true },
  { id: '2', name: 'Test User', email: 'user@example.com', role: 'user', isVerified: true },
];

export const login = async (email, password) => {
  if (USE_MOCK) {
    await mockDelay();
    const user = mockUsers.find((u) => u.email === email);
    if (user && password === 'password') {
      // accept any password for mock
      return { ...user, token: 'mock-jwt-token' };
    }
    throw new Error('Invalid credentials');
  } else {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  }
};

export const register = async (name, email, password) => {
  if (USE_MOCK) {
    await mockDelay();
    const existing = mockUsers.find((u) => u.email === email);
    if (existing) throw new Error('Email already registered');
    const newUser = {
      id: String(mockUsers.length + 1),
      name,
      email,
      role: 'user',
      isVerified: false,
    };
    mockUsers.push(newUser);
    return { message: 'Registration successful. Please verify your email.', user: newUser };
  } else {
    const response = await api.post('/auth/register', { name, email, password });
    return response.data;
  }
};

export const logout = async () => {
  if (USE_MOCK) {
    await mockDelay();
    return { message: 'Logged out' };
  } else {
    await api.post('/auth/logout');
  }
};

export const verifyEmail = async (token) => {
  if (USE_MOCK) {
    await mockDelay();
    // In mock, just return success
    return { message: 'Email verified' };
  } else {
    const response = await api.get(`/auth/verify-email/${token}`);
    return response.data;
  }
};

export const forgotPassword = async (email) => {
  if (USE_MOCK) {
    await mockDelay();
    console.log(`Password reset link sent to ${email}`);
    return { message: 'Password reset email sent' };
  } else {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  }
};

export const resetPassword = async (token, password) => {
  if (USE_MOCK) {
    await mockDelay();
    return { message: 'Password reset successful' };
  } else {
    const response = await api.post(`/auth/reset-password/${token}`, { password });
    return response.data;
  }
};

// Get current user (if token stored)
export const getCurrentUser = async () => {
  if (USE_MOCK) {
    await mockDelay();
    const stored = localStorage.getItem('auth-storage');
    if (stored) {
      const { state } = JSON.parse(stored);
      return state.user;
    }
    return null;
  } else {
    const response = await api.get('/auth/me');
    return response.data;
  }
};
