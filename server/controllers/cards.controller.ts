import type { Request, Response } from "express";
import { getAllCards, createCard, deleteCard } from "../services/cards.service.ts";

export async function getCards(req: Request, res: Response): Promise<void> {
  try {
    const hideDone = req.query.hideDone === "true";
    const cards = await getAllCards(hideDone);
    res.json(cards);
  } catch (error) {
    console.error("Ошибка при получении карточек:", error);
    res.status(500).json({ error: "Внутренняя ошибка сервера" });
  }
}

export async function createCardHandler(req: Request, res: Response): Promise<void> {
  const card = await createCard(req.body.title);
  res.status(201).json(card);
}

export async function deleteCardHandler(req: Request, res: Response): Promise<void> {
  if (isNaN(Number(req.params.id))) {
    res.status(400).json({ error: "ID карточки должен быть числом" });
    return;
  }

  const deleted = await deleteCard(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }
  res.status(204).send();
}