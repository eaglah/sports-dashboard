import { useQuery } from "@tanstack/react-query";
import { teamsApi } from "../api/team";
import type { League } from "../types/league";

export const useTeams = (league: League) => {
  return useQuery({
    queryKey: ["league", league],
    queryFn: () => teamsApi.getTeamsByLeague(league),
    select: (data) => data.sports[0].leagues[0].teams,
  });
};
