// Класс для стандартизированной обработки ошибок в приложении
class AppError extends Error {
    constructor(message, statusCode) {
        super(message); // Вызов конструктора родительского класса Error
        
        this.statusCode = statusCode; // HTTP статус-код (400, 404, 500 и т.д.)
        
        // Определяем тип ошибки: "fail" для клиентских ошибок (4xx), "error" для серверных (5xx)
        this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
        
        this.isOperational = true; // Флаг: ожидаемая операционная ошибка (не баг)

        // Захват стека вызовов для точного указания места ошибки
        // Исключаем конструктор из стека для чистоты вывода
        Error.captureStackTrace(this, this.constructor);
    }
}

export default AppError;