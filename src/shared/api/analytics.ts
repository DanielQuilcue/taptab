import { delay } from '@/shared/lib/utils'
import { mockAnalytics } from '@/shared/lib/mock-data'
import type { Analytics } from '@/shared/types'

export async function fetchAnalytics(): Promise<Analytics> {
  await delay(900)
  return mockAnalytics
}
