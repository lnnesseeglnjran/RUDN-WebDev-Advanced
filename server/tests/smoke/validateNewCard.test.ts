import { describe, it, expect } from "vitest";
import { validateNewCard } from "../../middleware/validateNewCard.ts";

describe("smoke: validateNewCard", () => {
  it("отклоняет пустое или пробельное название карточки", () => {
    let statusCode = 0;
    let jsonBody: unknown = null;
    let nextCalled = false;

    const req = { body: { title: "   " } } as any;
    const res = {
      status(code: number) {
        statusCode = code;
        return this;
      },
      json(body: unknown) {
        jsonBody = body;
        return this;
      },
    } as any;

    validateNewCard(req, res, () => {
      nextCalled = true;
    });

    expect(statusCode).toBe(400);
    expect(jsonBody).toBeTruthy();
    expect(nextCalled).toBe(false);
  });
});