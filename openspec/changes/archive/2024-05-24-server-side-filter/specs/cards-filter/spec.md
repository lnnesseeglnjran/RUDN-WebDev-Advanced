## ADDED Requirements

### Requirement: Серверная фильтрация выполненных карточек
Сервер SHALL принимать параметр `hideDone` в query string и фильтровать карточки на уровне SQL-запроса.

#### Scenario: Запрос с фильтром
- **WHEN** клиент отправляет GET /cards?hideDone=true
- **THEN** сервер возвращает только карточки с `is_done = false`

#### Scenario: Неверное значение
- **WHEN** клиент отправляет GET /cards?hideDone=abc
- **THEN** сервер отвечает 400 Bad Request
