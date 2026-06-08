// src/prisma/client.js
// Импорт Prisma Client из сгенерированной папки
import { PrismaClient } from "./generated/prisma/index.js";
// Адаптер для подключения к PostgreSQL
import { PrismaPg } from "@prisma/adapter-pg";
// PostgreSQL клиент для управления пулом соединений
import pg from "pg";

// Создаем адаптер PostgreSQL с пулом соединений
// connectionString берется из переменной окружения DATABASE_URL
const adapter = new PrismaPg(
    new pg.Pool({
        connectionString: process.env.DATABASE_URL,
    }),
);

// Инициализируем Prisma Client с адаптером
const prisma = new PrismaClient({ adapter });

// Экспортируем клиент для использования в приложении
export default prisma;