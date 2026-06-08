// Маршруты для управления комнатами чата
import { Router } from 'express'
import * as roomController from '../controllers/roomController.js'
import authenticate from '../middleware/authenticate.js'
import { validate } from '../validators/auth.js'
import { createRoomSchema } from '../validators/room.js'

const router = Router()

// Публичные маршруты (не требуют аутентификации)
router.get('/', roomController.getRooms)           // Список всех комнат
router.get('/:id', roomController.getRoomById)     // Детали комнаты

// Защищенные маршруты (требуют аутентификации)
router.post('/', authenticate, validate(createRoomSchema), roomController.createRoom)     // Создать комнату
router.delete('/:id', authenticate, roomController.deleteRoom)                           // Удалить комнату
router.post('/:id/join', authenticate, roomController.joinRoom)                          // Войти в комнату
router.post('/:id/leave', authenticate, roomController.leaveRoom)                        // Покинуть комнату

export default router