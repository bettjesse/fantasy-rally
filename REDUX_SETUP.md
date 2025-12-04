# Redux Setup Documentation

## Overview
Successfully migrated from React Context API to Redux Toolkit for state management.

## What Changed

### 1. Dependencies Added
- `@reduxjs/toolkit` - Official Redux toolkit with simplified configuration
- `react-redux` - React bindings for Redux

### 2. New Files Created

#### `/src/store/slices/authSlice.ts`
Redux slice for authentication state:
- **State**: `user` (User object or null), `isAuthenticated` (boolean)
- **Actions**:
  - `setUser(user)` - Sets the authenticated user and saves to localStorage
  - `logout()` - Clears user state and removes from localStorage
  - `loadUserFromStorage()` - Loads user from localStorage on app init

#### `/src/store/store.ts`
Redux store configuration:
- Configures the store with auth reducer
- Exports `RootState` and `AppDispatch` types for TypeScript

#### `/src/store/hooks.ts`
Typed hooks for Redux:
- `useAppDispatch()` - Typed version of `useDispatch`
- `useAppSelector()` - Typed version of `useSelector`

### 3. Files Modified

#### `/src/main.tsx`
- Replaced `AuthProvider` with Redux `Provider`
- Added `store.dispatch(loadUserFromStorage())` to load user on app start

#### `/src/hooks/useLogin.ts`
- Replaced `useAuth()` with `useAppDispatch()`
- Changed `setUser()` to `dispatch(setUser())`

#### `/src/hooks/useRegister.ts`
- Replaced `useAuth()` with `useAppDispatch()`
- Changed `setUser()` to `dispatch(setUser())`

#### `/src/components/common/Navbar.tsx`
- Replaced `useAuth()` with `useAppSelector((state) => state.auth)`
- Added `useAppDispatch()` for logout
- Changed `logout()` to `dispatch(logoutAction())`

#### `/src/pages/Dashboard.tsx`
- Replaced `useAuth()` with `useAppSelector((state) => state.auth)`

#### `/src/pages/Login.tsx`
- **Fixed**: Previously contained Register component (bug)
- Now has proper Login component with email/password form
- Uses `useLogin()` hook and navigates to dashboard on success

## How to Use Redux in Your Components

### Reading State
```typescript
import { useAppSelector } from '../store/hooks';

const MyComponent = () => {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  
  return <div>{user?.username}</div>;
};
```

### Dispatching Actions
```typescript
import { useAppDispatch } from '../store/hooks';
import { setUser, logout } from '../store/slices/authSlice';

const MyComponent = () => {
  const dispatch = useAppDispatch();
  
  const handleLogin = (userData) => {
    dispatch(setUser(userData));
  };
  
  const handleLogout = () => {
    dispatch(logout());
  };
  
  return <button onClick={handleLogout}>Logout</button>;
};
```

## Benefits Over Context API

1. **Better Performance**: Redux uses fine-grained subscriptions, so components only re-render when their specific data changes
2. **DevTools**: Redux DevTools browser extension for time-travel debugging
3. **Middleware Support**: Easy to add middleware for logging, API calls, etc.
4. **Scalability**: Better structure for large applications with complex state
5. **TypeScript Support**: Excellent type inference and safety

## State Persistence

User authentication persists across page refreshes via:
1. `setUser()` action automatically saves to localStorage
2. `loadUserFromStorage()` called on app initialization in `main.tsx`
3. httpOnly cookies for the JWT token (set by backend)

## Testing the Setup

1. **Start dev server**: `npm run dev`
2. **Register**: Go to `/register`, create an account
3. **Auto-login**: Should automatically log in and redirect to `/dashboard`
4. **Refresh**: Reload the page - you should stay logged in
5. **Logout**: Click logout button - should clear state and redirect
6. **Login**: Go to `/login`, use your credentials - should work properly

## Next Steps

You can now:
- Add more slices for other features (teams, rallies, etc.)
- Add Redux middleware for API calls
- Install Redux DevTools browser extension for debugging
- Create selectors for computed/derived state
