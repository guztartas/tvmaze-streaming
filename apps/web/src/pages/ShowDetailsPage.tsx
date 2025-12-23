import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Episode, ShowDetails } from "@tvmaze/shared";
import { groupEpisodesBySeason } from "@tvmaze/shared";
import CommentsPanel from "../components/CommentsPanel";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import Poster from "../components/Poster";
import SeasonSection from "../components/SeasonSection";
import { fetchWatched, updateWatched } from "../infra/localApi";
import { fetchShowDetails, fetchShowEpisodes } from "../infra/tvmaze";
import { joinGenres } from "../utils/format";

const ShowDetailsPage = () => {
  const params = useParams();
  const showId = Number(params.id);
  const [show, setShow] = useState<ShowDetails | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [watchedIds, setWatchedIds] = useState<Set<number>>(new Set());
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );
  const [error, setError] = useState<string | null>(null);
  const [watchedError, setWatchedError] = useState<string | null>(null);

  useEffect(() => {
    if (!Number.isFinite(showId) || showId <= 0) {
      setStatus("error");
      setError("Invalid show id.");
      return;
    }

    let active = true;
    setStatus("loading");
    setError(null);

    Promise.all([fetchShowDetails(showId), fetchShowEpisodes(showId)])
      .then(([details, episodeList]) => {
        if (active) {
          setShow(details);
          setEpisodes(episodeList);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (active) {
          setError("Could not load show details.");
          setStatus("error");
        }
      });

    return () => {
      active = false;
    };
  }, [showId]);

  useEffect(() => {
    if (!Number.isFinite(showId) || showId <= 0) {
      return;
    }
    let active = true;

    fetchWatched(showId)
      .then((ids) => {
        if (active) {
          setWatchedIds(new Set(ids));
        }
      })
      .catch(() => {
        if (active) {
          setWatchedError("Watched state could not be loaded.");
        }
      });

    return () => {
      active = false;
    };
  }, [showId]);

  const seasonGroups = useMemo(
    () => groupEpisodesBySeason(episodes),
    [episodes]
  );

  const watchedCount = useMemo(() => {
    if (!episodes.length) {
      return 0;
    }
    let count = 0;
    for (const episode of episodes) {
      if (watchedIds.has(episode.id)) {
        count += 1;
      }
    }
    return count;
  }, [episodes, watchedIds]);

  const handleToggle = useCallback(async (episodeId: number, watched: boolean) => {
    setWatchedError(null);

    setWatchedIds((prev) => {
      const next = new Set(prev);
      if (watched) {
        next.add(episodeId);
      } else {
        next.delete(episodeId);
      }
      return next;
    });

    try {
      await updateWatched({ showId, episodeId, watched });
    } catch (toggleError) {
      setWatchedError("Failed to save watched state.");
      setWatchedIds((prev) => {
        const next = new Set(prev);
        if (watched) {
          next.delete(episodeId);
        } else {
          next.add(episodeId);
        }
        return next;
      });
    }
  }, [showId]);

  if (status === "loading") {
    return <LoadingState title="Loading show details" />;
  }

  if (status === "error" || !show) {
    return (
      <EmptyState
        title="Unable to load show"
        description={error || "Please go back and try another show."}
      />
    );
  }

  return (
    <section className="details-page">
      <div className="details-header">
        <Link to="/" className="back-link">
          Back to search
        </Link>
      </div>

      <div className="details-hero">
        <Poster src={show.posterUrl} title={show.title} className="hero-poster" />
        <div className="details-info">
          <p className="hero-kicker">Series detail</p>
          <h1>{show.title}</h1>
          <p className="details-meta">
            {show.year ? `Premiered ${show.year}` : "Year unknown"}
          </p>
          <p className="details-genres">
            {show.genres.length
              ? joinGenres(show.genres)
              : "No genre data available"}
          </p>
          <p className="details-summary">
            {show.summary || "No summary available for this show."}
          </p>
          <div className="details-stats">
            <div>
              <p className="stat-label">Episodes watched</p>
              <p className="stat-value">
                {watchedCount}/{episodes.length}
              </p>
            </div>
            <div>
              <p className="stat-label">Seasons</p>
              <p className="stat-value">{seasonGroups.length}</p>
            </div>
            <div>
              <p className="stat-label">Total episodes</p>
              <p className="stat-value">{episodes.length}</p>
            </div>
          </div>
        </div>
      </div>

      {watchedError && <p className="error-text">{watchedError}</p>}

      <div className="details-layout">
        <div className="episodes-column">
          {seasonGroups.length === 0 && (
            <EmptyState
              title="No episodes found"
              description="TV Maze did not return any episodes for this show."
            />
          )}
          {seasonGroups.map((group) => (
            <SeasonSection
              key={group.season}
              group={group}
              watchedIds={watchedIds}
              onToggle={handleToggle}
            />
          ))}
        </div>
        <CommentsPanel showId={showId} episodes={episodes} />
      </div>
    </section>
  );
};

export default ShowDetailsPage;
