import { memo } from "react";
import type { Episode, SeasonGroup } from "@tvmaze/shared";
import EpisodeCard from "./EpisodeCard";

type SeasonSectionProps = {
  group: SeasonGroup<Episode>;
  watchedIds: Set<number>;
  onToggle: (episodeId: number, watched: boolean) => void;
};

const SeasonSection = ({ group, watchedIds, onToggle }: SeasonSectionProps) => {
  return (
    <section className="season-section">
      <div className="season-header">
        <h3>Season {group.season}</h3>
        <span>{group.episodes.length} episodes</span>
      </div>
      <div className="season-episodes">
        {group.episodes.map((episode) => (
          <EpisodeCard
            key={episode.id}
            episode={episode}
            watched={watchedIds.has(episode.id)}
            onToggle={onToggle}
          />
        ))}
      </div>
    </section>
  );
};

const MemoizedSeasonSection = memo(SeasonSection);
MemoizedSeasonSection.displayName = "SeasonSection";

export default MemoizedSeasonSection;
