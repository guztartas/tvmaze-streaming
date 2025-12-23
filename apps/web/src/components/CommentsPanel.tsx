import { memo, useCallback, useEffect, useMemo, useState } from "react";
import type { ChangeEvent } from "react";
import type { Comment, Episode } from "@tvmaze/shared";
import {
  formatEpisodeCode,
  normalizeCommentInput,
  validateCommentInput,
} from "@tvmaze/shared";
import { createComment, fetchComments } from "../infra/localApi";
import CommentForm from "./CommentForm";
import CommentList from "./CommentList";
import EmptyState from "./EmptyState";

const sortEpisodes = (episodes: Episode[]) => {
  return [...episodes].sort((a, b) => {
    if (a.season !== b.season) {
      return a.season - b.season;
    }
    return (a.number ?? 0) - (b.number ?? 0);
  });
};

type CommentsPanelProps = {
  showId: number;
  episodes: Episode[];
};

const CommentsPanel = ({ showId, episodes }: CommentsPanelProps) => {
  const [scope, setScope] = useState<"show" | "episode">("show");
  const [selectedEpisodeId, setSelectedEpisodeId] = useState<number | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEpisodeReady = scope === "show" || selectedEpisodeId !== null;
  const handleScopeShow = useCallback(() => setScope("show"), []);
  const handleScopeEpisode = useCallback(() => setScope("episode"), []);
  const handleEpisodeChange = useCallback(
    (event: ChangeEvent<HTMLSelectElement>) => {
      setSelectedEpisodeId(Number(event.target.value));
    },
    []
  );

  const episodeOptions = useMemo(() => {
    return sortEpisodes(episodes).map((episode) => ({
      id: episode.id,
      label: `${formatEpisodeCode(episode.season, episode.number)} - ${episode.name}`,
    }));
  }, [episodes]);

  useEffect(() => {
    if (scope === "episode") {
      const stillValid = episodeOptions.some(
        (episode) => episode.id === selectedEpisodeId
      );

      if (!stillValid) {
        setSelectedEpisodeId(episodeOptions[0]?.id ?? null);
      }
    }
  }, [scope, episodeOptions, selectedEpisodeId]);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchComments(
          showId,
          scope === "episode" ? selectedEpisodeId : null
        );
        if (active) {
          setComments(data);
        }
      } catch (loadError) {
        if (active) {
          setError("Failed to load comments.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    if (showId && (scope === "show" || selectedEpisodeId)) {
      load();
    } else if (scope === "episode" && !selectedEpisodeId) {
      setComments([]);
    }

    return () => {
      active = false;
    };
  }, [showId, scope, selectedEpisodeId]);

  const handleSubmit = useCallback(async () => {
    if (!isEpisodeReady) {
      setFormErrors(["Select an episode before posting."]);
      return;
    }
    setIsSubmitting(true);
    setFormErrors([]);

    const draft = normalizeCommentInput({
      showId,
      episodeId: scope === "episode" ? selectedEpisodeId : null,
      author,
      body,
    });

    const validation = validateCommentInput(draft);
    if (!validation.ok) {
      setFormErrors(validation.errors);
      setIsSubmitting(false);
      return;
    }

    try {
      const created = await createComment(draft);
      setComments((prev) => [created, ...prev]);
      setBody("");
    } catch (submitError) {
      setFormErrors(["Failed to submit comment."]);
    } finally {
      setIsSubmitting(false);
    }
  }, [
    author,
    body,
    isEpisodeReady,
    scope,
    selectedEpisodeId,
    showId,
  ]);

  return (
    <aside className="comments-panel">
      <div className="panel-header">
        <h3>Community notes</h3>
        <p>Share quick thoughts about this series.</p>
      </div>

      <div className="toggle-group" role="tablist">
        <button
          type="button"
          className={scope === "show" ? "active" : ""}
          onClick={handleScopeShow}
        >
          Series comments
        </button>
        <button
          type="button"
          className={scope === "episode" ? "active" : ""}
          onClick={handleScopeEpisode}
        >
          Episode comments
        </button>
      </div>

      {scope === "episode" && (
        <div className="episode-selector">
          <label>
            Episode
            <select
              value={selectedEpisodeId ?? ""}
              onChange={handleEpisodeChange}
              disabled={!episodeOptions.length}
            >
              {episodeOptions.length === 0 && (
                <option value="">No episodes yet</option>
              )}
              {episodeOptions.map((episode) => (
                <option key={episode.id} value={episode.id}>
                  {episode.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      <CommentForm
        author={author}
        body={body}
        errors={formErrors}
        isSubmitting={isSubmitting}
        isDisabled={!isEpisodeReady}
        onAuthorChange={setAuthor}
        onBodyChange={setBody}
        onSubmit={handleSubmit}
      />

      <div className="comment-list-wrapper">
        {isLoading && <p className="muted">Loading comments...</p>}
        {error && <p className="error-text">{error}</p>}
        {!isLoading && !error && comments.length === 0 && (
          <EmptyState
            title="No comments yet"
            description="Start the conversation and add the first note."
          />
        )}
        {!isLoading && !error && comments.length > 0 && (
          <CommentList comments={comments} />
        )}
      </div>
    </aside>
  );
};

const MemoizedCommentsPanel = memo(CommentsPanel);
MemoizedCommentsPanel.displayName = "CommentsPanel";

export default MemoizedCommentsPanel;
