import { useQuery } from "@tanstack/react-query";
import { scoreboardApi } from "../api/scoreboard";
import type { League } from "../types/league";

export const useEventSummary = (league: League, eventId: string) => {
  return useQuery({
    queryKey: ["eventSummary", league, eventId],
    queryFn: () => scoreboardApi.getEventSummary(league, eventId),
    select: (data) => data.gameInfo.venue,
  });
};
