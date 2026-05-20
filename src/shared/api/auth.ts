import { delay } from '@/shared/lib/utils'
import { mockUser } from '@/shared/lib/mock-data'
import type { User, LoginCredentials } from '@/shared/types'

export async function loginUser(credentials: LoginCredentials): Promise<User> {
  await delay(1000)
  if (credentials.email === 'manager@taptab.app' && credentials.password === 'admin123') {
    return mockUser
  }
  throw new Error('Invalid credentials')
}
