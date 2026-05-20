import { QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { queryClient } from '@/shared/lib/query-client'

interface ProvidersProps {
  children: React.ReactNode
}

export function Providers({ children }: ProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'hsl(240 10% 5.5%)',
            color: 'hsl(0 0% 98%)',
            border: '1px solid hsl(240 3.7% 15.9%)',
            fontSize: '13px',
            borderRadius: '8px',
          },
          success: {
            iconTheme: { primary: 'hsl(142 76% 36%)', secondary: 'hsl(0 0% 98%)' },
          },
          error: {
            iconTheme: { primary: 'hsl(0 62.8% 50%)', secondary: 'hsl(0 0% 98%)' },
          },
          duration: 2500,
        }}
      />
    </QueryClientProvider>
  )
}
