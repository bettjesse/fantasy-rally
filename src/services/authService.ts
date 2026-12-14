import { apiRequest } from './api';

export interface RegisterData {
  username: string;
  email: string;
  password: string;
}

export interface RegisterResponse {
  message: string;
  user: {
    id: number;
    username: string;
    email: string;
    is_admin: boolean;
  };
}

export interface LoginData {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  token: string;
  user: {
    id: number;
    username: string;
    email: string;
    is_admin: boolean;
  };
}

export const registerUser = async (data: RegisterData): Promise<RegisterResponse> => {
  return apiRequest<RegisterResponse>('/api/signup', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

export const loginUser = async (data: LoginData): Promise<LoginResponse> => {
  return apiRequest<LoginResponse>('/api/login', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  is_admin: boolean;
}

export const getCurrentUser = async (): Promise<AuthUser> => {
  const { user } = await apiRequest<{ user: AuthUser }>('/api/me');
  return user;
};

export const logoutUser = async (): Promise<void> => {
  await apiRequest('/api/logout', { method: 'POST' }).catch(() => undefined);
};

export const requestPasswordReset = async (email: string): Promise<string> => {
  const { message } = await apiRequest<{ message: string }>('/api/password/forgot', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
  return message;
};

export const resetPassword = async (token: string, password: string): Promise<string> => {
  const { message } = await apiRequest<{ message: string }>('/api/password/reset', {
    method: 'POST',
    body: JSON.stringify({ token, password }),
  });
  return message;
};
