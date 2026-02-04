import { useQuery } from "@tanstack/react-query";
import { scoreboardApi } from "../api/scoreboard";
import type { League } from "../types/league";

export const useScoreboard = (league: League) => {
  return useQuery({
    queryKey: ["league", league],
    queryFn: () => scoreboardApi.getScoreboardByLeague(league),
    select: (data) => data.events,
  });
};
