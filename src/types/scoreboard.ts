export interface ScoreboardResponse {
  events: {
    name: string;
    shortName: string;
    id: string;
    date: string;
  }[];
}

export interface EventSummaryResponse {
  gameInfo: {
    venue: {
      address: { city: string; state: string };
      city: string;
      state: string;
      fullName: string;
      grass: boolean;
      guid: string;
      id: string;
      images: { href: string; width: number; height: number; alt: string }[];
      shortName: string;
    };
  };
}
