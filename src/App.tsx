import CssBaseline from "@mui/material/CssBaseline";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider as GlobalStoreProvider } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router";
import { ColorModeContextProvider } from "./contexts/color-mode";
import { DashboardLayout } from "./layouts/dashboard-layout";
import Home from "./pages/home";
import Teams from "./pages/teams";
import { store } from "./store";

const queryClient = new QueryClient();

function App() {
  return (
    <GlobalStoreProvider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <ColorModeContextProvider>
            <CssBaseline />

            <Routes>
              <Route element={<DashboardLayout />}>
                <Route element={<Home />} path="/" />
                <Route element={<Teams />} path="/teams" />
              </Route>
            </Routes>
          </ColorModeContextProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </GlobalStoreProvider>
  );
}

export default App;
