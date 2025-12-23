import { Router } from "express";
import { addComment, fetchComments } from "../application/commentService.js";
import { fetchWatched, setWatched } from "../application/watchedService.js";

const router = Router();
const asyncHandler =
  (handler: (req: any, res: any, next: any) => Promise<void>) =>
  (req: any, res: any, next: any) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };

router.get("/health", (_req, res) => {
  res.json({ ok: true });
});

router.get(
  "/watched",
  asyncHandler(async (req, res) => {
    const showId = Number(req.query.showId);
    if (!Number.isFinite(showId) || showId <= 0) {
      res.status(400).json({ error: "showId is required" });
      return;
    }

    const watchedEpisodeIds = await fetchWatched(showId);
    res.json({ showId, watchedEpisodeIds });
  })
);

router.put(
  "/watched",
  asyncHandler(async (req, res) => {
    const { showId, episodeId, watched } = req.body || {};
    const showIdNumber = Number(showId);
    const episodeIdNumber = Number(episodeId);

    if (!Number.isFinite(showIdNumber) || showIdNumber <= 0) {
      res.status(400).json({ error: "showId must be a positive number" });
      return;
    }

    if (!Number.isFinite(episodeIdNumber) || episodeIdNumber <= 0) {
      res.status(400).json({ error: "episodeId must be a positive number" });
      return;
    }

    if (typeof watched !== "boolean") {
      res.status(400).json({ error: "watched must be boolean" });
      return;
    }

    await setWatched(showIdNumber, episodeIdNumber, watched);
    res.status(204).end();
  })
);

router.get(
  "/comments",
  asyncHandler(async (req, res) => {
    const showId = Number(req.query.showId);
    const episodeIdRaw = req.query.episodeId;
    const episodeIdNumber =
      episodeIdRaw === undefined ? Number.NaN : Number(episodeIdRaw);

    if (!Number.isFinite(showId) || showId <= 0) {
      res.status(400).json({ error: "showId is required" });
      return;
    }

    if (
      episodeIdRaw !== undefined &&
      (!Number.isFinite(episodeIdNumber) || episodeIdNumber <= 0)
    ) {
      res.status(400).json({ error: "episodeId must be a positive number" });
      return;
    }

    const episodeId = Number.isFinite(episodeIdNumber)
      ? episodeIdNumber
      : null;
    const comments = await fetchComments(showId, episodeId);
    res.json({ showId, episodeId, comments });
  })
);

router.post(
  "/comments",
  asyncHandler(async (req, res) => {
    const { showId, episodeId, author, body } = req.body || {};

    const result = await addComment({
      showId: Number(showId),
      episodeId:
        episodeId === undefined || episodeId === null ? null : Number(episodeId),
      author: author ?? null,
      body: String(body ?? ""),
    });

    if (!result.ok) {
      res.status(400).json({ errors: result.errors });
      return;
    }

    res.status(201).json({ comment: result.comment });
  })
);

export default router;
