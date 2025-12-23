import { pool } from "../db/pool.js";

export const getWatchedEpisodes = async (showId: number) => {
  const result = await pool.query<{ episode_id: number }>(
    "SELECT episode_id FROM episode_watched WHERE show_id = $1 AND watched = true",
    [showId]
  );

  return result.rows.map((row) => Number(row.episode_id));
};

export const upsertWatchedEpisode = async (
  showId: number,
  episodeId: number,
  watched: boolean
) => {
  await pool.query(
    `
      INSERT INTO episode_watched (show_id, episode_id, watched)
      VALUES ($1, $2, $3)
      ON CONFLICT (show_id, episode_id)
      DO UPDATE SET watched = EXCLUDED.watched, updated_at = NOW();
    `,
    [showId, episodeId, watched]
  );
};
