import type { CommentInput, ValidationResult } from "../domain/types.js";

const MAX_BODY = 500;
const MAX_AUTHOR = 60;

export const normalizeCommentInput = (input: CommentInput): CommentInput => {
  return {
    ...input,
    body: input.body.trim(),
    author: input.author?.trim() || null,
  };
};

export const validateCommentInput = (input: CommentInput): ValidationResult => {
  const errors: string[] = [];
  const body = input.body.trim();
  const author = input.author?.trim();

  if (!Number.isFinite(input.showId) || input.showId <= 0) {
    errors.push("showId must be a positive number");
  }

  if (input.episodeId !== undefined && input.episodeId !== null) {
    if (!Number.isFinite(input.episodeId) || input.episodeId <= 0) {
      errors.push("episodeId must be a positive number");
    }
  }

  if (!body) {
    errors.push("comment body is required");
  }

  if (body.length > MAX_BODY) {
    errors.push(`comment body must be <= ${MAX_BODY} chars`);
  }

  if (author && author.length > MAX_AUTHOR) {
    errors.push(`author must be <= ${MAX_AUTHOR} chars`);
  }

  return {
    ok: errors.length === 0,
    errors,
  };
};
