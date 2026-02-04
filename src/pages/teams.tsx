import {
  Box,
  Divider,
  Drawer,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useTeams } from "../hooks/useTeams";
import type { RootState } from "../store";
import type { Team } from "../types/team";

const TeamsPage = () => {
  const selectedLeague = useSelector(
    (state: RootState) => state.league.selectedLeague
  );
  const { data, isLoading } = useTeams(selectedLeague);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);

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
              <TableCell>Name</TableCell>
              <TableCell>Abbreviation</TableCell>
              <TableCell>Location</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map(({ team }) => (
              <TableRow
                key={team.id}
                onClick={() => setSelectedTeam(team)}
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
                <TableCell>{team.displayName}</TableCell>
                <TableCell>{team.abbreviation}</TableCell>
                <TableCell>{team.location}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Drawer
        anchor="right"
        onClose={() => setSelectedTeam(null)}
        open={!!selectedTeam}
      >
        <Box sx={{ width: 400, p: 3 }}>
          {selectedTeam && (
            <>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Box>
                  <Typography variant="h5">
                    {selectedTeam.displayName}
                  </Typography>
                  <Typography color="textSecondary" variant="caption">
                    {selectedTeam.abbreviation}
                  </Typography>
                </Box>

                <img
                  alt={selectedTeam.logos[0].alt}
                  height={50}
                  src={selectedTeam.logos[0].href}
                  width={50}
                />
              </Box>

              <Divider sx={{ my: 2 }} />

              <Typography
                color="textSecondary"
                sx={{ mb: 1 }}
                variant="subtitle2"
              >
                Location
              </Typography>
              <Typography sx={{ mb: 2 }}>{selectedTeam.location}</Typography>

              <Typography
                color="textSecondary"
                sx={{ mb: 1 }}
                variant="subtitle2"
              >
                Brand color
              </Typography>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  backgroundColor: `#${selectedTeam.color}`,
                  borderRadius: 2,
                }}
                title="Primary Color"
              />

              <Divider sx={{ my: 2 }} />

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "start",
                  gap: 0.5,
                }}
              >
                {selectedTeam.links.map((link) => (
                  <Typography
                    component="a"
                    href={link.href}
                    key={link.href}
                    sx={{
                      color: "primary.main",
                      textDecoration: "none",
                      "&:hover": { textDecoration: "underline" },
                    }}
                    target="_blank"
                    variant="body2"
                  >
                    {link.text}
                  </Typography>
                ))}
              </Box>
            </>
          )}
        </Box>
      </Drawer>
    </>
  );
};

export default TeamsPage;
