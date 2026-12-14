import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import { store } from './store/store'
import { loadUserFromStorage, logout, setUser } from './store/slices/authSlice'
import { getCurrentUser } from './services/authService'
import { UNAUTHORIZED_EVENT } from './services/api'
import './index.css'
import App from './App.tsx'

const queryClient = new QueryClient()

// Restore the cached user, then confirm the session cookie is still valid
store.dispatch(loadUserFromStorage())
if (store.getState().auth.isAuthenticated) {
  getCurrentUser()
    .then((user) => store.dispatch(setUser(user)))
    .catch(() => store.dispatch(logout()))
}
window.addEventListener(UNAUTHORIZED_EVENT, () => store.dispatch(logout()))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
)
