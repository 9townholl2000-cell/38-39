// Инициализация клиента Supabase для работы с аутентификацией и БД
import { createClient } from '@supabase/supabase-js'
import config from '../config.js'

// Создаем экземпляр Supabase клиента с URL и анонимным ключом из конфига
const supabase = createClient(config.supabase.url, config.supabase.anonKey)

// Экспортируем клиент для использования в приложении
export default supabase