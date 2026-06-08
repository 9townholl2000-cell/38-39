// Основной файл приложения Express
import express from 'express'
import helmet from 'helmet'           // Защита HTTP-заголовков
import cors from 'cors'              // Настройка CORS
import rateLimit from 'express-rate-limit' // Ограничение количества запросов
import config from '../config.js'
import errorHandler from '../middleware/errorHandler.js'
import authRouter from '../routes/auth.js'
import roomsRouter from '../routes/rooms.js'
import messagesRouter from '../routes/messages.js'
import { swaggerUi, spec } from '../docs/swagger.js'

const app = express()

// Настройка лимита запросов: не более 100 за 15 минут
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 минут
    max: 100,                 // максимум запросов
})

// Глобальные middleware
app.use(helmet())                     // Безопасность
app.use(cors(config.cors))            // CORS из конфига
app.use(express.json())               // Парсинг JSON

// Маршруты
app.use('/api/auth', limiter, authRouter)      // Аутентификация (с лимитом)
app.use('/api/rooms', roomsRouter)             // Управление комнатами
app.use('/api/rooms', messagesRouter)          // Сообщения в комнатах
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(spec)) // Документация

// Глобальный обработчик ошибок (должен быть последним)
app.use(errorHandler)

export default app