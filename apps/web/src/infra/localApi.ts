import type { Comment, CommentInput } from "@tvmaze/shared";

const API_BASE = import.meta.env.VITE_API_BASE || "/api";

const handleResponse = async <T,>(response: Response): Promise<T> => {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Request failed");
  }
  return response.json() as Promise<T>;
};

export const fetchWatched = async (showId: number): Promise<number[]> => {
  const response = await fetch(`${API_BASE}/watched?showId=${showId}`);
  const data = await handleResponse<{ watchedEpisodeIds: number[] }>(response);
  return data.watchedEpisodeIds ?? [];
};

export const updateWatched = async (payload: {
  showId: number;
  episodeId: number;
  watched: boolean;
}) => {
  const response = await fetch(`${API_BASE}/watched`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Failed to update watched state");
  }
};

export const fetchComments = async (
  showId: number,
  episodeId?: number | null
): Promise<Comment[]> => {
  const params = new URLSearchParams({ showId: String(showId) });
  if (episodeId) {
    params.set("episodeId", String(episodeId));
  }

  const response = await fetch(`${API_BASE}/comments?${params.toString()}`);
  const data = await handleResponse<{ comments: Comment[] }>(response);
  return data.comments ?? [];
};

export const createComment = async (
  input: CommentInput
): Promise<Comment> => {
  const response = await fetch(`${API_BASE}/comments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  const data = await handleResponse<{ comment: Comment }>(response);
  return data.comment;
};
