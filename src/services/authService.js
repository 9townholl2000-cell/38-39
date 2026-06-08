// Сервис для работы с аутентификацией (регистрация, вход, выход)
import supabase from '../utils/supabase.js'
import prisma from '../prisma/prismaClient.js'
import AppError from '../utils/appError.js'

// Регистрация нового пользователя
export async function register(email, password, name) {
    // 1. Создаем пользователя в Supabase Auth
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) throw new AppError(error.message, 400)

    // 2. Создаем запись пользователя в нашей БД (Prisma)
    const user = await prisma.user.create({
        data: {
            supabaseId: data.user.id, // Связываем с Supabase ID
            email,
            name,
        },
    })

    // Возвращаем данные пользователя и сессию
    return { user, session: data.session }
}

// Вход существующего пользователя
export async function login(email, password) {
    // Аутентификация через Supabase
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw new AppError('Неверный электронный адрес или пароль', 401)

    // Возвращаем сессию с access/refresh токенами
    return { session: data.session }
}

// Выход из системы (отзыв токена)
export async function logout(accessToken) {
    // Отзываем токен в Supabase
    const { error } = await supabase.auth.signOut(accessToken)
    if (error) throw new AppError(error.message, 400)
}