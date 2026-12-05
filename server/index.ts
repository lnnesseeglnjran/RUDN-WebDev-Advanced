import express from "express";
import { cardsRouter } from "./routes/cards.routes.ts"; 
import { pool } from "./db/pool.ts";

const app = express();
const PORT = 3001;

app.use(express.json());
app.use("/cards", cardsRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Маршрут не найден" });
});

const check = await pool.query("SELECT count(*) FROM cards");
console.log("Карточек в базе:", check.rows[0].count);

app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});