import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App.tsx'
import { ApiError } from './api'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: (failureCount, error) => {
        if (error instanceof ApiError) {
          if (error.status === 429 || error.status >= 500) {
            return failureCount < 3
          }
        }
        return false
      },
      retryDelay: (attempt, error) => {
        if (error instanceof ApiError && error.retryAfter) {
          return error.retryAfter * 1000
        }
        return Math.min(1000 * 2 ** attempt, 30_000)
      },
    },
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
)