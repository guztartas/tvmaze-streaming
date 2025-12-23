import { describe, expect, it } from "vitest";
import {
  applyWatchedState,
  formatEpisodeCode,
  groupEpisodesBySeason,
  stripHtmlSummary,
} from "../src";

const baseEpisode = {
  name: "Episode",
  summary: null,
  runtime: null,
  image: null,
};

describe("episodes usecases", () => {
  it("applies watched state and groups by season", () => {
    const episodes = [
      { ...baseEpisode, id: 1, season: 2, number: 2 },
      { ...baseEpisode, id: 2, season: 1, number: 1 },
      { ...baseEpisode, id: 3, season: 1, number: 2 },
    ];

    const watched = new Set([2, 3]);
    const withWatch = applyWatchedState(episodes, watched);
    const grouped = groupEpisodesBySeason(withWatch);

    expect(grouped).toHaveLength(2);
    expect(grouped[0].season).toBe(1);
    expect(grouped[0].episodes.map((episode) => episode.id)).toEqual([2, 3]);
    expect(grouped[0].episodes.every((episode) => episode.watched)).toBe(true);
    expect(grouped[1].season).toBe(2);
    expect(grouped[1].episodes[0].watched).toBe(false);
  });

  it("formats episode codes with padding", () => {
    expect(formatEpisodeCode(1, 2)).toBe("S01E02");
    expect(formatEpisodeCode(10, 11)).toBe("S10E11");
    expect(formatEpisodeCode(1, null)).toBe("S01E00");
  });

  it("strips html from summaries", () => {
    const summary = "<p>Hello <b>world</b>.</p>";
    expect(stripHtmlSummary(summary)).toBe("Hello world.");
    expect(stripHtmlSummary(null)).toBe("");
  });
});
