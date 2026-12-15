import { pool } from "../db/pool.ts";

export async function resetDb(): Promise<void> {
  await pool.query(`
    DROP TABLE IF EXISTS test.cards CASCADE;
    DROP TABLE IF EXISTS test.users CASCADE;

    CREATE TABLE test.users (
      id serial PRIMARY KEY,
      email text NOT NULL UNIQUE
    );

    CREATE TABLE test.cards (
      id serial PRIMARY KEY,
      title text NOT NULL,
      is_done boolean NOT NULL DEFAULT false,
      is_urgent boolean NOT NULL DEFAULT false,
      owner_id integer NOT NULL REFERENCES test.users(id)
    );

    INSERT INTO test.users (id, email)
    VALUES (1, 'test@example.com');

    INSERT INTO test.cards (title, is_done, is_urgent, owner_id)
    VALUES
      ('Тестовая карточка 1', false, false, 1),
      ('Выполненная карточка', true, false, 1),
      ('Тестовая карточка 3', false, true, 1);
  `);
}