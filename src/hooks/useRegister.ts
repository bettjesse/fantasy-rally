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
    onSuccess: async (_data, variables) => {
      // Auto-login after successful registration
      try {
        const loginResponse = await loginUser({
          email: variables.email,
          password: variables.password,
        });
        dispatch(setUser(loginResponse.user));
        options?.onAutoLoginSuccess?.();
      } catch (error) {
        options?.onAutoLoginError?.(error as ApiException);
      }
    },
  });
};
