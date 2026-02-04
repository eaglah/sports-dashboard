import type { LEAGUES } from "../constants/league";

export type League = (typeof LEAGUES)[number]["value"];
