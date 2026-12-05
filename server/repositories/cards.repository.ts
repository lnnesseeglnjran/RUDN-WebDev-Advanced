import { pool } from "../db/pool.ts";
import type { Card } from "../types/card.ts";

interface CardRow {
  id: number;
  title: string;
  is_done: boolean;
  is_urgent: boolean;
  owner_id: number;
}

const toCard = (row: CardRow): Card => ({
  id: String(row.id),
  title: row.title,
  isDone: row.is_done,
  isUrgent: row.is_urgent,
});

export const findAll = async (hideDone: boolean = false): Promise<Card[]> => {
  let query = "SELECT * FROM cards";
  const values: boolean[] = [];

  if (hideDone) {
    query += " WHERE is_done = $1";
    values.push(false);
  }

  query += " ORDER BY id";

  const result = await pool.query<CardRow>(query, values);
  return result.rows.map(toCard);
};

export const create = async (title: string, ownerId: number): Promise<Card> => {
  const result = await pool.query<CardRow>(
    "INSERT INTO cards (title, owner_id) VALUES ($1, $2) RETURNING *",
    [title, ownerId]
  );
  return toCard(result.rows[0]);
};

export const remove = async (id: number): Promise<boolean> => {
  const result = await pool.query("DELETE FROM cards WHERE id = $1", [id]);
  return (result.rowCount ?? 0) > 0;
};

export const toggleDone = async (id: number, isDone: boolean): Promise<Card | null> => {
  const result = await pool.query<CardRow>(
    "UPDATE cards SET is_done = $1 WHERE id = $2 RETURNING *",
    [isDone, id]
  );
  return result.rows.length > 0 ? toCard(result.rows[0]) : null;
};