import { getWatchedEpisodes, upsertWatchedEpisode } from "../infra/watchedRepository.js";

export const fetchWatched = async (showId: number) => {
  return getWatchedEpisodes(showId);
};

export const setWatched = async (
  showId: number,
  episodeId: number,
  watched: boolean
) => {
  await upsertWatchedEpisode(showId, episodeId, watched);
};
