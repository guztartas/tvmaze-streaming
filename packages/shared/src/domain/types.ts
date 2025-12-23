export type ShowSummary = {
  id: number;
  title: string;
  year?: number | null;
  posterUrl?: string | null;
};

export type ShowDetails = {
  id: number;
  title: string;
  year?: number | null;
  posterUrl?: string | null;
  genres: string[];
  summary?: string | null;
};

export type Episode = {
  id: number;
  name: string;
  season: number;
  number: number | null;
  summary?: string | null;
  runtime?: number | null;
  image?: string | null;
};

export type EpisodeWithWatch = Episode & {
  watched: boolean;
};

export type SeasonGroup<T = Episode> = {
  season: number;
  episodes: T[];
};

export type Comment = {
  id: string;
  showId: number;
  episodeId?: number | null;
  author?: string | null;
  body: string;
  createdAt: string;
};

export type CommentInput = {
  showId: number;
  episodeId?: number | null;
  author?: string | null;
  body: string;
};

export type ValidationResult = {
  ok: boolean;
  errors: string[];
};
