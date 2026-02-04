import type { League } from "../types/league";
import type {
  EventSummaryResponse,
  ScoreboardResponse,
} from "../types/scoreboard";
import { apiClient } from "./client";

export const scoreboardApi = {
  getScoreboardByLeague: (league: League): Promise<ScoreboardResponse> => {
    const endpoints: Record<League, string> = {
      nba: "sports/basketball/nba/scoreboard",
      nfl: "sports/football/nfl/scoreboard",
    };

    return apiClient.get(endpoints[league]).json();
  },
  getEventSummary: (
    league: League,
    eventId: string
  ): Promise<EventSummaryResponse> => {
    const endpoints: Record<League, string> = {
      nba: `sports/basketball/nba/summary?event=${eventId}`,
      nfl: `sports/football/nfl/summary?event=${eventId}`,
    };

    return apiClient.get(endpoints[league]).json();
  },
};
