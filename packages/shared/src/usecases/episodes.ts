import type { Episode, EpisodeWithWatch, SeasonGroup } from "../domain/types.js";

export const applyWatchedState = (
  episodes: Episode[],
  watchedIds: Set<number>
): EpisodeWithWatch[] => {
  return episodes.map((episode) => ({
    ...episode,
    watched: watchedIds.has(episode.id),
  }));
};

export const groupEpisodesBySeason = <T extends { season: number; number: number | null }>(
  episodes: T[]
): SeasonGroup<T>[] => {
  const sorted = [...episodes].sort((a, b) => {
    if (a.season !== b.season) {
      return a.season - b.season;
    }
    const aNumber = a.number ?? 0;
    const bNumber = b.number ?? 0;
    return aNumber - bNumber;
  });

  const grouped = new Map<number, T[]>();

  for (const episode of sorted) {
    if (!grouped.has(episode.season)) {
      grouped.set(episode.season, []);
    }
    grouped.get(episode.season)?.push(episode);
  }

  return Array.from(grouped.entries()).map(([season, seasonEpisodes]) => ({
    season,
    episodes: seasonEpisodes,
  }));
};

export const formatEpisodeCode = (season: number, number: number | null) => {
  const seasonCode = String(season).padStart(2, "0");
  const episodeCode = String(number ?? 0).padStart(2, "0");
  return `S${seasonCode}E${episodeCode}`;
};

export const stripHtmlSummary = (summary?: string | null) => {
  if (!summary) {
    return "";
  }
  return summary.replace(/<[^>]*>/g, "").trim();
};
