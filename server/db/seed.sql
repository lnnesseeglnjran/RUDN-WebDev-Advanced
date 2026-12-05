INSERT INTO users (email) VALUES ('student@example.com');

INSERT INTO cards (title, is_done, is_urgent, owner_id) VALUES
  ('Спроектировать структуру доски', true, false, (SELECT id FROM users WHERE email = 'student@example.com')),
  ('Подключить доску к серверу', false, true, (SELECT id FROM users WHERE email = 'student@example.com')),
  ('Добавить фильтр выполненных карточек', false, false, (SELECT id FROM users WHERE email = 'student@example.com'));