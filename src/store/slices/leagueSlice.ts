import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { League } from "../../types/league";

interface State {
  selectedLeague: League;
}

const initialState: State = {
  selectedLeague: "nba",
};

const leagueSlice = createSlice({
  name: "league",
  initialState,
  reducers: {
    selectLeague(state, action: PayloadAction<State["selectedLeague"]>) {
      state.selectedLeague = action.payload;
    },
  },
});

export const { selectLeague } = leagueSlice.actions;
export default leagueSlice.reducer;
