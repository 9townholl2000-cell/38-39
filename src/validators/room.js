// Валидация для комнат чата (Zod)
import { z } from 'zod'

// Схема валидации создания комнаты
export const createRoomSchema = z.object({
    name: z.string().min(1).max(100), // Название от 1 до 100 символов
})