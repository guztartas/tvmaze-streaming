import { memo, useCallback } from "react";
import type { Episode } from "@tvmaze/shared";
import { formatEpisodeCode } from "@tvmaze/shared";
import Poster from "./Poster";

type EpisodeCardProps = {
  episode: Episode;
  watched: boolean;
  onToggle: (episodeId: number, watched: boolean) => void;
};

const EpisodeCard = ({ episode, watched, onToggle }: EpisodeCardProps) => {
  const handleToggle = useCallback(() => {
    onToggle(episode.id, !watched);
  }, [episode.id, onToggle, watched]);

  return (
    <article className="episode-card">
      <Poster
        src={episode.image}
        title={episode.name}
        className="episode-poster"
      />
      <div className="episode-info">
        <div className="episode-header">
          <span className="episode-code">
            {formatEpisodeCode(episode.season, episode.number)}
          </span>
          <h4>{episode.name}</h4>
        </div>
        <p className="episode-summary">
          {episode.summary || "No summary available for this episode."}
        </p>
        <div className="episode-meta">
          <span>{episode.runtime ? `${episode.runtime} min` : "Runtime TBD"}</span>
          <label className="episode-toggle">
            <input
              type="checkbox"
              checked={watched}
              onChange={handleToggle}
            />
            <span>{watched ? "Watched" : "Mark watched"}</span>
          </label>
        </div>
      </div>
    </article>
  );
};

const MemoizedEpisodeCard = memo(EpisodeCard);
MemoizedEpisodeCard.displayName = "EpisodeCard";

export default MemoizedEpisodeCard;
