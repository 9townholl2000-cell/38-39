// Контроллеры для обработки запросов аутентификации
import * as authService from '../services/authService.js'

// Регистрация нового пользователя
export async function register(req, res, next) {
    try {
        const { email, password, name } = req.body
        const { user, session } = await authService.register(email, password, name)
        res.status(200).json({ user, session }) // 200 OK
    } catch (error) {
        next(error) // Передача ошибки в глобальный обработчик
    }
}

// Вход пользователя
export async function login(req, res, next) {
    try {
        const { email, password } = req.body
        const { session } = await authService.login(email, password)
        res.status(200).json({ session }) // Возвращаем сессию с токенами
    } catch (error) {
        next(error)
    }
}

// Выход из системы (отзыв токена)
export async function logout(req, res, next) {
    try {
        // Извлекаем Bearer токен из заголовка Authorization
        const token = req.headers.authorization.split(' ')[1]
        await authService.logout(token)
        res.status(200).json({ message: 'Выход выполнен' })
    } catch (error) {
        next(error)
    }
}