import { describe, expect, it } from "vitest";
import { normalizeCommentInput, validateCommentInput } from "../src";

describe("comments usecases", () => {
  it("normalizes and validates comment input", () => {
    const normalized = normalizeCommentInput({
      showId: 10,
      episodeId: 2,
      author: "  Sam  ",
      body: "  Nice episode!  ",
    });

    expect(normalized.author).toBe("Sam");
    expect(normalized.body).toBe("Nice episode!");

    const validation = validateCommentInput(normalized);
    expect(validation.ok).toBe(true);
  });

  it("rejects invalid comment input", () => {
    const validation = validateCommentInput({
      showId: 0,
      body: "   ",
    });

    expect(validation.ok).toBe(false);
    expect(validation.errors.length).toBeGreaterThan(0);
  });
});
