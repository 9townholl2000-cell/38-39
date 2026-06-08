// Валидация данных для маршрутов аутентификации (Zod)
import { z } from "zod";
import AppError from "../utils/appError.js";

// Middleware для валидации тела запроса по схеме
export function validate(schema) {
    return (req, res, next) => {
        // Проверяем данные на соответствие схеме
        const result = schema.safeParse(req.body);
        
        // Если валидация не прошла - возвращаем ошибку с первым сообщением
        if (!result.success) {
            return next(new AppError(result.error.errors[0].message, 400));
        }
        
        // Подставляем валидированные данные обратно в req.body
        req.body = result.data;
        next();
    };
}

// Схема валидации регистрации
export const registerSchema = z.object({
    email: z.string().email(),        // Должен быть корректным email
    password: z.string().min(8),      // Пароль минимум 8 символов
    name: z.string().min(1).optional(), // Имя опционально, но не пустое
});

// Схема валидации входа
export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
});