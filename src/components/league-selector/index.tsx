import { amber, deepOrange, pink } from "@mui/material/colors";
import { styled } from "@mui/material/styles";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { LEAGUES } from "../../constants/league";
import type { AppDispatch, RootState } from "../../store";
import { selectLeague } from "../../store/slices/leagueSlice";

const Container = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: "4px",
  borderRadius: "32px",
  height: "40px",
  border: `1px solid ${theme.palette.primary.contrastText}`,
  position: "relative",
}));

const SlidingBackground = styled("div")(({ theme }) => ({
  position: "absolute",
  height: "calc(100% - 8px)",
  borderRadius: "32px",
  background: `linear-gradient(90deg, ${pink[400]} 0%,${amber[500]} 100%)`,
  transition: "all 0.3s ease",
  top: "4px",
  zIndex: 0,
  ...theme.applyStyles("dark", {
    background: `linear-gradient(90deg, ${deepOrange[400]} 0%,${amber[400]} 100%)`,
  }),
}));

const OptionButton = styled("button")<{ isSelected: boolean }>(({ theme }) => ({
  padding: "0 1em",
  borderRadius: "32px",
  border: "none",
  height: "100%",
  color: theme.palette.primary.contrastText,
  backgroundColor: "transparent",
  cursor: "pointer",
  fontWeight: 500,
  position: "relative",
  zIndex: 1,
}));

export const LeagueSelector = () => {
  const selectedLeague = useSelector(
    (state: RootState) => state.league.selectedLeague
  );
  const dispatch = useDispatch<AppDispatch>();
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [backgroundStyle, setBackgroundStyle] = useState({
    left: 0,
    width: 0,
  });

  useEffect(() => {
    const selectedIndex = LEAGUES.findIndex(
      (league) => league.value === selectedLeague
    );
    const selectedButton = buttonRefs.current[selectedIndex];

    if (selectedButton) {
      setBackgroundStyle({
        left: selectedButton.offsetLeft,
        width: selectedButton.offsetWidth,
      });
    }
  }, [selectedLeague]);

  return (
    <Container>
      <SlidingBackground
        style={{
          left: `${backgroundStyle.left}px`,
          width: `${backgroundStyle.width}px`,
        }}
      />
      {LEAGUES.map((league, index) => (
        <OptionButton
          isSelected={selectedLeague === league.value}
          key={league.value}
          onClick={() => dispatch(selectLeague(league.value))}
          ref={(el) => {
            buttonRefs.current[index] = el;
          }}
          type="button"
        >
          {league.label}
        </OptionButton>
      ))}
    </Container>
  );
};
