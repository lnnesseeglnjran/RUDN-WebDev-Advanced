import { describe, it, expect } from "vitest";
import { validateHideDone } from "../../middleware/validateHideDone.ts";

describe("smoke: validateHideDone", () => {
  it("отклоняет недопустимое значение hideDone", () => {
    let statusCode = 0;
    let jsonBody: unknown = null;
    let nextCalled = false;

    const req = { query: { hideDone: "maybe" } } as any;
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

    validateHideDone(req, res, () => {
      nextCalled = true;
    });

    expect(statusCode).toBe(400);
    expect(jsonBody).toBeTruthy();
    expect(nextCalled).toBe(false);
  });
});