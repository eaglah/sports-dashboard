import { blue, yellow } from "@mui/material/colors";
import Switch from "@mui/material/Switch";
import { styled } from "@mui/material/styles";

export const ThemeSwitcher = styled(Switch)(({ theme }) => {
  return {
    width: 62,
    height: 34,
    padding: 7,
    "& .MuiSwitch-switchBase": {
      margin: 1,
      padding: 0,
      transform: "translateX(6px)",
      "&.Mui-checked": {
        transform: "translateX(22px)",
        "& .MuiSwitch-thumb:before": {
          backgroundImage: `url('/icons/moon.svg')`,
        },
        "& + .MuiSwitch-track": {
          opacity: 1,
          ...theme.applyStyles("dark", {
            backgroundColor: blue.A700,
          }),
        },
      },
    },
    "& .MuiSwitch-thumb": {
      backgroundColor: theme.palette.secondary.light,
      width: 32,
      height: 32,
      "&::before": {
        content: "''",
        position: "absolute",
        width: "100%",
        height: "100%",
        left: 0,
        top: 0,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundImage: `url('/icons/sun.svg')`,
      },
    },
    "& .MuiSwitch-track": {
      opacity: 1,
      backgroundColor: yellow.A400,
      borderRadius: 20 / 2,
    },
  };
});
