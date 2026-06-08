// Контроллеры для управления сообщениями в комнатах чата
import * as messageService from '../services/messageService.js'

// Получить все сообщения комнаты
export async function getMessages(req, res, next) {
    try {
        // req.params.id - ID комнаты из URL
        const messages = await messageService.getMessages(req.params.id)
        res.status(200).json({ messages })
    } catch (error) {
        next(error)
    }
}

// Отправить новое сообщение в комнату
export async function createMessage(req, res, next) {
    try {
        const message = await messageService.createMessage(
            req.params.id,        // ID комнаты из URL
            req.user.sub,         // Supabase ID пользователя (из токена)
            req.body.content      // Текст сообщения из body
        )
        res.status(201).json({ message }) // 201 Created
    } catch (error) {
        next(error)
    }
}