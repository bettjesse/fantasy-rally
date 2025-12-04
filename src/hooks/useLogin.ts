import { useMutation } from '@tanstack/react-query';
import { loginUser } from '../services/authService';
import type { LoginData, LoginResponse } from '../services/authService';
import { ApiException } from '../services/api';
import { useAppDispatch } from '../store/hooks';
import { setUser } from '../store/slices/authSlice';

export const useLogin = () => {
  const dispatch = useAppDispatch();
  
  return useMutation<LoginResponse, ApiException, LoginData>({
    mutationFn: loginUser,
    onSuccess: (data) => {
      console.log('Login successful - Full response:', data);
      console.log('User data:', data.user);
      console.log('Token:', data.token);
      
      // Cookie is automatically set by backend (httpOnly)
      // Store user in Redux and localStorage
      console.log('Dispatching setUser with:', data.user);
      dispatch(setUser(data.user));
    },
    onError: (error) => {
      console.error('Login failed:', error.message);
    },
  });
};
