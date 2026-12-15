import { Router } from "express";
import {
  getCards,
  createCardHandler,
  toggleCardDoneHandler,
  deleteCardHandler,
} from "../controllers/cards.controller.ts";
import { validateNewCard } from "../middleware/validateNewCard.ts";
import { validateHideDone } from "../middleware/validateHideDone.ts";

const router = Router();

router.get("/", validateHideDone, getCards);
router.post("/", validateNewCard, createCardHandler);
router.patch("/:id/done", toggleCardDoneHandler);
router.delete("/:id", deleteCardHandler);

export const cardsRouter = router;