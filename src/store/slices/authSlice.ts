import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface User {
  id: number;
  username: string;
  email: string;
  is_admin: boolean;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      console.log('Redux setUser action - Payload:', action.payload);
      state.user = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem('user', JSON.stringify(action.payload));
      console.log('Redux setUser - Updated state:', { user: state.user, isAuthenticated: state.isAuthenticated });
    },
    logout: (state) => {
      console.log('Redux logout action');
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem('user');
    },
    loadUserFromStorage: (state) => {
      const storedUser = localStorage.getItem('user');
      console.log('Redux loadUserFromStorage - Found in localStorage:', storedUser);
      if (storedUser) {
        state.user = JSON.parse(storedUser);
        state.isAuthenticated = true;
        console.log('Redux loadUserFromStorage - Loaded user:', state.user);
      }
    },
  },
});

export const { setUser, logout, loadUserFromStorage } = authSlice.actions;
export default authSlice.reducer;
