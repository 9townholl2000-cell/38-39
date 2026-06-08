// Маршруты для аутентификации
import { Router } from 'express'
import * as authController from './controllers/authController.js'
import authenticate from './middleware/authenticate.js'
import { validate, registerSchema, loginSchema } from './validators/auth.js'

const router = Router()

// Регистрация нового пользователя
// POST /api/auth/register
// Требует: email, password, name (опционально)
router.post('/register', validate(registerSchema), authController.register)

// Вход пользователя
// POST /api/auth/login
// Требует: email, password
router.post('/login', validate(loginSchema), authController.login)

// Выход из системы (отзыв токена)
// POST /api/auth/logout
// Требует: Bearer токен в заголовке Authorization
router.post('/logout', authenticate, authController.logout)

export default router