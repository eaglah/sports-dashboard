interface Logo {
  href: string;
  alt: string;
  rel: string[];
  width: number;
  height: number;
}

interface Link {
  language: string;
  rel: string[];
  href: string;
  text: string;
  shortText: string;
  isExternal: boolean;
  isPremium: boolean;
  isHidden: boolean;
}

export interface Team {
  id: string;
  uid: string;
  slug: string;
  abbreviation: string;
  displayName: string;
  shortDisplayName: string;
  name: string;
  nickname: string;
  location: string;
  color: string;
  alternateColor: string;
  isActive: boolean;
  isAllStar: boolean;
  logos: Logo[];
  links: Link[];
}

interface TeamWrapper {
  team: Team;
}

interface Season {
  year: number;
  displayName: string;
}

interface League {
  id: string;
  uid: string;
  name: string;
  abbreviation: string;
  shortName: string;
  slug: string;
  teams: TeamWrapper[];
  year: number;
  season: Season;
}

interface Sport {
  id: string;
  uid: string;
  name: string;
  slug: string;
  leagues: League[];
}

export interface Game {
  id: string;
  uid: string;
  date: string;
  name: string;
  shortName: string;
  status: {
    type: {
      id: string;
      name: string;
      state: string;
      completed: boolean;
      description: string;
      detail: string;
      shortDetail: string;
    };
    displayClock?: string;
    period?: number;
  };
  competitions: Array<{
    id: string;
    uid: string;
    type: string;
    timeValid: boolean;
    recent: boolean;
    competitors: Array<{
      id: string;
      uid: string;
      type: string;
      order: number;
      homeAway: string;
      team: Team;
      score?: {
        value: number;
        displayValue: string;
      };
      curatedRank: {
        current: number;
      };
      statistics?: Array<{
        name: string;
        displayName: string;
        shortDisplayName: string;
        description: string;
        value?: number;
        displayValue: string;
      }>;
    }>;
    venue?: {
      id: string;
      fullName: string;
      address: {
        city: string;
        state: string;
      };
      capacity: number;
      indoor: boolean;
    };
  }>;
}

export interface TeamsResponse {
  sports: Sport[];
}
