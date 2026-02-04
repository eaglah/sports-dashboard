import { Box, Typography } from "@mui/material";
import AppBar from "@mui/material/AppBar";
import Container from "@mui/material/Container";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { useContext } from "react";
import { NavLink, Outlet, useLocation } from "react-router";
import { LeagueSelector } from "../../components/league-selector";
import { ThemeSwitcher } from "../../components/theme-switcher";
import { ColorModeContext } from "../../contexts/color-mode";

const tabs = [
  { label: "Home", to: "/" },
  { label: "Teams", to: "/teams" },
];

export const DashboardLayout = () => {
  const { mode, setMode } = useContext(ColorModeContext);
  const location = useLocation();
  const currentTab = tabs.findIndex((tab) => location.pathname === tab.to);

  return (
    <>
      <AppBar elevation={0} enableColorOnDark position="sticky">
        <Container
          maxWidth="xl"
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "1em",
              padding: "4px 0",
            }}
          >
            <Tabs value={currentTab === -1 ? 0 : currentTab}>
              {tabs.map((tab) => (
                <Tab
                  component={NavLink}
                  key={tab.to}
                  label={<Typography variant="body1">{tab.label}</Typography>}
                  sx={{
                    color: (theme) => theme.palette.primary.contrastText,
                    opacity: "75%",
                    "&.Mui-selected": {
                      color: (theme) => theme.palette.primary.contrastText,
                      opacity: "100%",
                    },
                  }}
                  to={tab.to}
                />
              ))}
            </Tabs>

            <LeagueSelector />
          </Box>
          <ThemeSwitcher checked={mode === "dark"} onChange={setMode} />
        </Container>
      </AppBar>

      <Outlet />
    </>
  );
};
