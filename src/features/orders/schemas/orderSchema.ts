import { z } from 'zod'

export const addItemSchema = z.object({
  menuItemId: z.string().min(1, 'Select a menu item'),
  quantity: z.number().int().min(1, 'Quantity must be at least 1').max(20),
})

export type AddItemFormValues = z.infer<typeof addItemSchema>

export const paymentSchema = z.object({
  tip: z.number().min(0).max(100),
  method: z.enum(['cash', 'card', 'split']),
  notes: z.string().optional(),
})

export type PaymentFormValues = z.infer<typeof paymentSchema>
