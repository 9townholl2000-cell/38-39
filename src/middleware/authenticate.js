// Middleware для аутентификации через JWT токены Supabase
import { createRemoteJWKSet, jwtVerify } from "jose";
import config from "../config.js";
import AppError from "../utils/appError.js";

// Создаем удаленный набор JWK-ключей для верификации подписи токенов Supabase
const JWKS = createRemoteJWKSet(
    new URL(`${config.supabase.url}/auth/v1/.well-known/jwks.json`),
);

// Issuer (издатель токена) - URL проекта Supabase
const ISSUER = `${config.supabase.url}/auth/v1`;

export default async function authenticate(req, res, next) {
    // Получаем заголовок Authorization
    const authHeader = req.headers.authorization;

    // Проверяем, что заголовок есть и начинается с "Bearer "
    if (!authHeader?.startsWith("Bearer ")) {
        return next(new AppError("Вы не авторизованы", 401));
    }

    // Извлекаем сам токен (убираем "Bearer ")
    const token = authHeader.slice(7).trim();

    try {
        // Верифицируем JWT токен с помощью JWKS
        const { payload } = await jwtVerify(token, JWKS, {
            issuer: ISSUER,              // Проверяем издателя
            audience: "authenticated",   // Проверяем аудиторию
        });

        // Сохраняем данные пользователя из токена в req.user
        req.user = payload;
        next();
    } catch (err) {
        console.error("JWT verify error:", err?.message);
        return next(new AppError("Недействительный или истекший токен", 401));
    }
}