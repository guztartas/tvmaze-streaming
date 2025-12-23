import express from "express";
import cors from "cors";
import path from "node:path";
import routes from "./presentation/routes.js";
import { env } from "./config/env.js";
import { runMigrations } from "./db/migrate.js";
import { pool } from "./db/pool.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", routes);
app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error("api error", error);
  res.status(500).json({ error: "Internal server error" });
});

if (env.publicDir) {
  const resolvedPublic = path.resolve(env.publicDir);
  app.use(express.static(resolvedPublic));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(resolvedPublic, "index.html"));
  });
}

const waitForDatabase = async () => {
  const attempts = 8;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      await pool.query("SELECT 1");
      return;
    } catch (error) {
      const delay = 500 * (attempt + 1);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
  throw new Error("Database not ready after retries.");
};

const start = async () => {
  await waitForDatabase();
  await runMigrations();

  app.listen(env.port, () => {
    console.log(`server listening on ${env.port}`);
  });
};

start().catch((error) => {
  console.error("failed to start server", error);
  process.exit(1);
});

process.on("SIGTERM", async () => {
  await pool.end();
  process.exit(0);
});
