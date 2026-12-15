import { describe, it, expect, beforeEach, afterAll } from "vitest";
import request from "supertest";
import { app } from "../app.ts";
import { pool } from "../db/pool.ts";
import { resetDb } from "./resetDb.ts";

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await pool.end();
});

describe("интеграция: 5 эндпоинтов карточек", () => {
  it("проверяет список, фильтр, создание, отметку выполнения и удаление", async () => {
    const all = await request(app).get("/cards").expect(200);
    expect(Array.isArray(all.body)).toBe(true);
    expect(all.body).toHaveLength(3);

    const filtered = await request(app).get("/cards?hideDone=true").expect(200);
    expect(filtered.body).toHaveLength(2);
    expect(filtered.body.every((card: any) => card.isDone === false)).toBe(true);

    const created = await request(app)
      .post("/cards")
      .send({ title: "Интеграционная карточка" })
      .expect(201);
    expect(created.body.title).toBe("Интеграционная карточка");
    expect(created.body.isDone).toBe(false);
    const createdId = created.body.id;

    const marked = await request(app)
      .patch(`/cards/${createdId}/done`)
      .send({ isDone: true })
      .expect(200);
    expect(marked.body.isDone).toBe(true);

    await request(app).delete(`/cards/${createdId}`).expect(204);

    const afterDelete = await request(app).get("/cards").expect(200);
    expect(afterDelete.body.some((card: any) => card.id === createdId)).toBe(false);
  });
});