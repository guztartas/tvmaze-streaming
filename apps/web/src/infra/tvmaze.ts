import {
  stripHtmlSummary,
  type Episode,
  type ShowDetails,
  type ShowSummary,
} from "@tvmaze/shared";
import { extractYear } from "../utils/format";

const API_BASE = "https://api.tvmaze.com";

type TvMazeImage = {
  medium?: string | null;
  original?: string | null;
};

type TvMazeShow = {
  id: number;
  name: string;
  premiered?: string | null;
  image?: TvMazeImage | null;
  genres: string[];
  summary?: string | null;
};

type TvMazeEpisode = {
  id: number;
  name: string;
  season: number;
  number: number | null;
  summary?: string | null;
  runtime?: number | null;
  image?: TvMazeImage | null;
};

type TvMazeSearchResult = {
  show: TvMazeShow;
};

const mapShowSummary = (show: TvMazeShow): ShowSummary => ({
  id: show.id,
  title: show.name,
  year: extractYear(show.premiered),
  posterUrl: show.image?.original || show.image?.medium || null,
});

const mapShowDetails = (show: TvMazeShow): ShowDetails => ({
  id: show.id,
  title: show.name,
  year: extractYear(show.premiered),
  posterUrl: show.image?.original || show.image?.medium || null,
  genres: show.genres ?? [],
  summary: stripHtmlSummary(show.summary),
});

const mapEpisode = (episode: TvMazeEpisode): Episode => ({
  id: episode.id,
  name: episode.name,
  season: episode.season,
  number: episode.number ?? null,
  summary: stripHtmlSummary(episode.summary),
  runtime: episode.runtime ?? null,
  image: episode.image?.original || episode.image?.medium || null,
});

export const searchShows = async (query: string): Promise<ShowSummary[]> => {
  const response = await fetch(
    `${API_BASE}/search/shows?q=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch shows");
  }

  const data: TvMazeSearchResult[] = await response.json();
  return data.map((result) => mapShowSummary(result.show));
};

export const fetchShowDetails = async (id: number): Promise<ShowDetails> => {
  const response = await fetch(`${API_BASE}/shows/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch show details");
  }
  const data: TvMazeShow = await response.json();
  return mapShowDetails(data);
};

export const fetchShowEpisodes = async (id: number): Promise<Episode[]> => {
  const response = await fetch(`${API_BASE}/shows/${id}/episodes`);
  if (!response.ok) {
    throw new Error("Failed to fetch episodes");
  }
  const data: TvMazeEpisode[] = await response.json();
  return data.map(mapEpisode);
};
