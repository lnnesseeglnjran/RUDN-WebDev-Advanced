import { app } from "./app.ts";

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});ы