// Сервис для работы с сообщениями в комнатах чата
import prisma from './prisma/prismaClient.js'
import AppError from '../utils/appError.js'

// Вспомогательная функция: получить пользователя по supabaseId
async function getUserBySupabaseId(supabaseId) {
    const user = await prisma.user.findUnique({ where: { supabaseId } })
    if (!user) throw new AppError('Пользователь не найден', 404)
    return user
}

// Получить все сообщения в комнате (от старых к новым)
export async function getMessages(roomId) {
    // Проверка существования комнаты
    const room = await prisma.room.findUnique({ where: { id: roomId } })
    if (!room) throw new AppError('Комната не найдена', 404)

    // Возвращаем сообщения с данными отправителя
    return prisma.message.findMany({
        where: { roomId },
        orderBy: { createdAt: 'asc' }, // Сортировка по дате: сначала старые
        include: {
            sender: {
                select: { id: true, name: true, email: true } // Только нужные поля
            }
        }
    })
}

// Создать новое сообщение в комнате
export async function createMessage(roomId, supabaseId, content) {
    // Получаем пользователя
    const user = await getUserBySupabaseId(supabaseId)
    
    // Проверка: является ли пользователь участником комнаты
    const member = await prisma.roomMember.findUnique({
        where: { userId_roomId: { userId: user.id, roomId } }
    })
    if (!member) throw new AppError('Вы не являетесь участником этой комнаты', 403)

    // Создаем сообщение и сразу возвращаем с данными отправителя
    return prisma.message.create({
        data: { roomId, senderId: user.id, content },
        include: {
            sender: {
                select: { id: true, name: true, email: true }
            }
        }
    })
}