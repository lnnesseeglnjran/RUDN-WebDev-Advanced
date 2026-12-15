import express from "express";
import { cardsRouter } from "./routes/cards.routes.ts";

export const app = express();

app.use(express.json());
app.use("/cards", cardsRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "Маршрут не найден" });
});