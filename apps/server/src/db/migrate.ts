import { pool } from "./pool.js";

export const runMigrations = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS episode_watched (
      show_id INTEGER NOT NULL,
      episode_id INTEGER NOT NULL,
      watched BOOLEAN NOT NULL DEFAULT false,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (show_id, episode_id)
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS comments (
      id TEXT PRIMARY KEY,
      show_id INTEGER NOT NULL,
      episode_id INTEGER NULL,
      author TEXT NULL,
      body TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(
    "CREATE INDEX IF NOT EXISTS comments_show_id_idx ON comments (show_id);"
  );

  await pool.query(
    "CREATE INDEX IF NOT EXISTS comments_episode_id_idx ON comments (episode_id);"
  );
};
