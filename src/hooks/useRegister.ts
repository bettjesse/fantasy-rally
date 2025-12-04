import { useMutation } from '@tanstack/react-query';
import { registerUser, loginUser } from '../services/authService';
import type { RegisterData, RegisterResponse } from '../services/authService';
import { ApiException } from '../services/api';
import { useAppDispatch } from '../store/hooks';
import { setUser } from '../store/slices/authSlice';

interface UseRegisterOptions {
  onAutoLoginSuccess?: () => void;
  onAutoLoginError?: (error: ApiException) => void;
}

export const useRegister = (options?: UseRegisterOptions) => {
  const dispatch = useAppDispatch();
  
  return useMutation<RegisterResponse, ApiException, RegisterData>({
    mutationFn: registerUser,
    onSuccess: async (data, variables) => {
      console.log('Registration successful:', data);
      
      // Auto-login after successful registration
      try {
        const loginResponse = await loginUser({
          email: variables.email,
          password: variables.password,
        });
        console.log('Auto-login successful:', loginResponse);
        console.log('User from login:', loginResponse.user);
        
        // Store user in Redux
        dispatch(setUser(loginResponse.user));
        
        options?.onAutoLoginSuccess?.();
      } catch (error) {
        console.error('Auto-login failed:', error);
        options?.onAutoLoginError?.(error as ApiException);
      }
    },
    onError: (error) => {
      console.error('Registration failed:', error.message);
    },
  });
};
