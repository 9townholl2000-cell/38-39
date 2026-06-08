// Конфигурация приложения с переменными окружения
import 'dotenv/config' // Загрузка .env файла

const config = {
  // Порт сервера (по умолчанию 3000)
  port: process.env.PORT || 3000,

  // Настройки Supabase (аутентификация и БД)
  supabase: {
    url: process.env.SUPABASE_URL,           // URL проекта Supabase
    anonKey: process.env.SUPABASE_ANON_KEY,  // Анонимный ключ API
  },

  // Настройки CORS для фронтенда
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173', // Разрешенный источник
    credentials: true, // Разрешить отправку cookies/авторизацию
  },

  // Окружение: development / production
  nodeEnv: process.env.NODE_ENV || 'development',
}

export default config