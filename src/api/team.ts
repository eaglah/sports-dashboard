import type { League } from "../types/league";
import type { TeamsResponse } from "../types/team";
import { apiClient } from "./client";

export const teamsApi = {
  getTeamsByLeague: (league: League): Promise<TeamsResponse> => {
    const endpoints: Record<League, string> = {
      nba: "sports/basketball/nba/teams",
      nfl: "sports/football/nfl/teams",
    };

    return apiClient.get(endpoints[league]).json();
  },
};
