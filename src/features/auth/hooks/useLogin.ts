import { useMutation } from '@tanstack/react-query'
import { useLocation } from 'wouter'
import toast from 'react-hot-toast'
import { loginUser } from '@/shared/api/auth'
import { useAuthStore } from '../store/authStore'
import type { LoginCredentials } from '@/shared/types'

export function useLogin() {
  const { login } = useAuthStore()
  const [, navigate] = useLocation()

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => loginUser(credentials),
    onSuccess: (user) => {
      login(user)
      toast.success(`Bienvenido, ${user.name.split(' ')[0]}!`)
      navigate('/tables')
    },
    onError: () => {
      toast.error('Credenciales incorrectas. Inténtalo de nuevo.')
    },
  })
}
