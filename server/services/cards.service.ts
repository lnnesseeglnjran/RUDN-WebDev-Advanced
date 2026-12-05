import * as cardsRepo from "../repositories/cards.repository.ts";
import type { Card } from "../types/card.ts";

const CURRENT_USER_ID = 1;

export async function getAllCards(hideDone: boolean = false): Promise<Card[]> {
  return cardsRepo.findAll(hideDone);
}

export async function createCard(title: string): Promise<Card> {
  return cardsRepo.create(title.trim(), CURRENT_USER_ID);
}

export async function deleteCard(id: string): Promise<boolean> {
  return cardsRepo.remove(Number(id));
}

export async function toggleCardDone(id: string, isDone: boolean): Promise<Card | null> {
  return cardsRepo.toggleDone(Number(id), isDone);
}