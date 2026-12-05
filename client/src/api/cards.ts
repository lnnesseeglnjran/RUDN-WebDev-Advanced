import type { Card } from "../types/card";

export async function fetchCards(hideDone: boolean = false): Promise<Card[]> {
  const url = hideDone ? "/api/cards?hideDone=true" : "/api/cards";
  
  const response = await fetch(url);
  if (!response.ok) throw new Error("Не удалось загрузить карточки");
  return response.json();
}

export async function createCard(title: string): Promise<Card> {
  const response = await fetch("/api/cards", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, isDone: false, isUrgent: false }),
  });
  if (!response.ok) throw new Error("Не удалось создать карточку");
  return response.json();
}