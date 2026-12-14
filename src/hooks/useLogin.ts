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
    // The auth cookie is set by the backend (httpOnly); we only keep the user profile
    onSuccess: (data) => {
      dispatch(setUser(data.user));
    },
  });
};
