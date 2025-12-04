import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import { store } from './store/store'
import { loadUserFromStorage } from './store/slices/authSlice'
import './index.css'
import App from './App.tsx'

const queryClient = new QueryClient()

// Load user from localStorage on app initialization
store.dispatch(loadUserFromStorage())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
)
