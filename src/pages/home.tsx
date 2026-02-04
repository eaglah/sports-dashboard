import {
  Box,
  Drawer,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
import { useState } from "react";
import { useSelector } from "react-redux";
import { EventSummary } from "../components/event-summary";
import { useScoreboard } from "../hooks/useScoreboard";
import type { RootState } from "../store";

const formatDate = (dateString: string) => {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateString));
};

const ScoreboardPage = () => {
  const selectedLeague = useSelector(
    (state: RootState) => state.league.selectedLeague
  );
  const { data, isLoading } = useScoreboard(selectedLeague);
  const [selectedEventId, setSelectedEventId] = useState<string>();

  if (isLoading) {
    return <CircularProgress sx={{ margin: "1em" }} />;
  }

  if (!data) {
    return null;
  }

  return (
    <>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Event</TableCell>
              <TableCell>Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((event) => (
              <TableRow
                key={event.id}
                onClick={() => setSelectedEventId(event.id)}
                sx={(theme) => ({
                  cursor: "pointer",
                  p: 2,
                  borderRadius: 1,

                  "&:hover": {
                    bgcolor: "grey.300",
                  },

                  ...theme.applyStyles("dark", {
                    "&:hover": {
                      bgcolor: "grey.800",
                    },
                  }),
                })}
              >
                <TableCell>{event.name}</TableCell>
                <TableCell>{formatDate(event.date)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Drawer
        anchor="right"
        onClose={() => setSelectedEventId(undefined)}
        open={Boolean(selectedEventId)}
      >
        <Box sx={{ width: 400, p: 2 }}>
          {selectedEventId && (
            <EventSummary eventId={selectedEventId} league={selectedLeague} />
          )}
        </Box>
      </Drawer>
    </>
  );
};

export default ScoreboardPage;
