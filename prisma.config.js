// prisma.config.ts
import { defineConfig } from 'prisma/config'
import 'dotenv/config' // загрузка переменных окружения из .env файла

// конфигурация Prisma для работы с базой данных
export default defineConfig({
    // путь к файлу схемы Prisma
    schema: './src/prisma/schema/schema.prisma',
    
    // настройки генератора Prisma Client
    generator: {
        output: './src/prisma/generated', // папка для сгенерированного клиента
    },
    
    // настройки подключения к базе данных
    datasource: {
        url: process.env.DIRECT_URL,      // URL подключения из переменных окружения
        provider: 'postgresql',            // тип базы данных - PostgreSQL
    },
})