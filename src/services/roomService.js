// Сервис для управления комнатами чата
import prisma from './prisma/prismaClient.js'
import AppError from './utils/appError.js'

// Вспомогательная функция: получить пользователя по supabaseId
async function getUserBySupabaseId(supabaseId) {
    const user = await prisma.user.findUnique({ where: { supabaseId } })
    if (!user) throw new AppError('Пользователь не найден', 404)
    return user
}

// Получить все комнаты (сортировка по дате создания)
export async function getRooms() {
    return prisma.room.findMany({
        orderBy: { createdAt: 'desc' },
    })
}

// Получить комнату по ID
export async function getRoomById(id) {
    const room = await prisma.room.findUnique({ where: { id } })
    if (!room) throw new AppError('Комната не найдена', 404)
    return room
}

// Создать новую комнату (с автоматическим добавлением создателя)
export async function createRoom(name, supabaseId) {
    const user = await getUserBySupabaseId(supabaseId)
    
    // Проверка на уникальность названия комнаты
    const existing = await prisma.room.findUnique({ where: { name } })
    if (existing) throw new AppError('Комната с таким названием уже существует', 400)
    
    // Создаем комнату
    const room = await prisma.room.create({ data: { name } })
    
    // Добавляем создателя в участники комнаты
    await prisma.roomMember.create({ data: { roomId: room.id, userId: user.id } })
    
    return room
}

// Удалить комнату
export async function deleteRoom(id) {
    const room = await prisma.room.findUnique({ where: { id } })
    if (!room) throw new AppError('Комната не найдена', 404)
    await prisma.room.delete({ where: { id } })
}

// Присоединиться к комнате
export async function joinRoom(roomId, supabaseId) {
    const user = await getUserBySupabaseId(supabaseId)
    
    // Проверка существования комнаты
    const room = await prisma.room.findUnique({ where: { id: roomId } })
    if (!room) throw new AppError('Комната не найдена', 404)

    // Проверка: не состоит ли уже в комнате
    const existing = await prisma.roomMember.findUnique({ 
        where: { userId_roomId: { userId: user.id, roomId } } 
    })
    if (existing) throw new AppError('Вы уже в этой комнате', 400)

    return prisma.roomMember.create({ data: { roomId, userId: user.id } })
}

// Покинуть комнату
export async function leaveRoom(roomId, supabaseId) {
    const user = await getUserBySupabaseId(supabaseId)
    
    // Проверка: состоит ли в комнате
    const member = await prisma.roomMember.findUnique({ 
        where: { userId_roomId: { userId: user.id, roomId } } 
    })
    if (!member) throw new AppError('Вы не в этой комнате', 400)
    
    await prisma.roomMember.delete({ 
        where: { userId_roomId: { userId: user.id, roomId } } 
    })
}