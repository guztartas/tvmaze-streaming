const toNumber = (value: string | undefined, fallback: number) => {
  if (!value) {
    return fallback;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export const env = {
  port: toNumber(process.env.PORT, 7777),
  db: {
    host: process.env.DB_HOST || "localhost",
    port: toNumber(process.env.DB_PORT, 5432),
    user: process.env.DB_USER || "tvmaze",
    password: process.env.DB_PASSWORD || "tvmaze",
    database: process.env.DB_NAME || "tvmaze",
  },
  publicDir: process.env.PUBLIC_DIR || "",
};
