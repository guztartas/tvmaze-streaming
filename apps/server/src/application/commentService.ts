import {
  normalizeCommentInput,
  validateCommentInput,
  type CommentInput,
} from "@tvmaze/shared";
import { createComment, listComments } from "../infra/commentRepository.js";

export const fetchComments = async (showId: number, episodeId?: number | null) => {
  return listComments(showId, episodeId);
};

export const addComment = async (input: CommentInput) => {
  const normalized = normalizeCommentInput(input);
  const validation = validateCommentInput(normalized);

  if (!validation.ok) {
    return {
      ok: false,
      errors: validation.errors,
    } as const;
  }

  const comment = await createComment(normalized);
  return {
    ok: true,
    comment,
  } as const;
};
