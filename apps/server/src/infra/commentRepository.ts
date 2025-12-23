import { randomUUID } from "node:crypto";
import type { Comment, CommentInput } from "@tvmaze/shared";
import { pool } from "../db/pool.js";

type CommentRow = {
  id: string;
  show_id: number;
  episode_id: number | null;
  author: string | null;
  body: string;
  created_at: string | Date;
};

const mapRowToComment = (row: CommentRow): Comment => {
  return {
    id: row.id,
    showId: Number(row.show_id),
    episodeId: row.episode_id === null ? null : Number(row.episode_id),
    author: row.author,
    body: row.body,
    createdAt: new Date(row.created_at).toISOString(),
  };
};

export const listComments = async (showId: number, episodeId?: number | null) => {
  const hasEpisode = episodeId !== undefined && episodeId !== null;
  const query = hasEpisode
    ? "SELECT * FROM comments WHERE show_id = $1 AND episode_id = $2 ORDER BY created_at DESC"
    : "SELECT * FROM comments WHERE show_id = $1 AND episode_id IS NULL ORDER BY created_at DESC";
  const params = hasEpisode ? [showId, episodeId] : [showId];

  const result = await pool.query(query, params);
  return result.rows.map(mapRowToComment);
};

export const createComment = async (input: CommentInput): Promise<Comment> => {
  const id = randomUUID();

  const result = await pool.query(
    `
      INSERT INTO comments (id, show_id, episode_id, author, body)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
    `,
    [
      id,
      input.showId,
      input.episodeId ?? null,
      input.author ?? null,
      input.body,
    ]
  );

  return mapRowToComment(result.rows[0]);
};
