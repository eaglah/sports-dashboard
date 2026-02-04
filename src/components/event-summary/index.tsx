import { Box, CircularProgress, Typography } from "@mui/material";
import { useEventSummary } from "../../hooks/useEventSummary";
import type { League } from "../../types/league";

interface Props {
  eventId: string;
  league: League;
}

export const EventSummary = ({ eventId, league }: Props) => {
  const { data, isLoading } = useEventSummary(league, eventId);

  if (isLoading) {
    return <CircularProgress sx={{ margin: "1em" }} />;
  }

  if (!data) {
    return null;
  }

  return (
    <Box>
      <Typography sx={{ mb: 2 }} variant="h6">
        {data.fullName}
      </Typography>

      <Typography color="textSecondary" sx={{ mb: 1 }} variant="subtitle2">
        Venue Name
      </Typography>
      <Typography sx={{ mb: 2 }}>{data.shortName}</Typography>

      <Typography color="textSecondary" sx={{ mb: 1 }} variant="subtitle2">
        Address
      </Typography>
      <Typography sx={{ mb: 2 }}>
        {data.address.city}, {data.address.state}
      </Typography>

      <Typography color="textSecondary" sx={{ mb: 1 }} variant="subtitle2">
        Surface
      </Typography>
      <Typography sx={{ mb: 2 }}>
        {data.grass ? "Grass" : "Artificial"}
      </Typography>

      {data.images && data.images.length > 0 && (
        <Box sx={{ mt: 2 }}>
          <Typography color="textSecondary" sx={{ mb: 1 }} variant="subtitle2">
            Stadium
          </Typography>
          <Box
            alt={data.fullName}
            component="img"
            src={data.images[0].href}
            sx={{
              width: "100%",
              borderRadius: 1,
              maxHeight: 300,
              objectFit: "cover",
            }}
          />
        </Box>
      )}
    </Box>
  );
};
