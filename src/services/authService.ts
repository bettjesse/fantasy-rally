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
  return apiRequest<RegisterResponse>('/signup', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

export const loginUser = async (data: LoginData): Promise<LoginResponse> => {
  return apiRequest<LoginResponse>('/login', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

export const getCurrentUser = async () => {
  return apiRequest<{ id: number; username: string; email: string }>('/api/user', {
    method: 'GET',
  });
};
