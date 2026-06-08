// Глобальный middleware для обработки ошибок
const errorHandler = (err, req, res, next) => {
    // Если ошибка операционная (ожидаемая) - отправляем клиенту её сообщение
    if (err.isOperational) {
        return res.status(err.statusCode).json({
            status: "error",
            message: err.message,
        });
    }

    // Непредвиденная ошибка - логируем для разработчика
    console.error("Необработанная ошибка:", err);
    
    // Клиенту отправляем общее сообщение без деталей
    res.status(500).json({
        status: "error",
        message: "Что-то пошло не так. Пожалуйста, попробуйте позже.",
    });
};

export default errorHandler;