// Валидация для сообщений чата (Zod)
import { z } from 'zod'

// Схема валидации создания сообщения
export const createMessageSchema = z.object({
    content: z.string().min(1).max(2000), // Текст от 1 до 2000 символов
})
