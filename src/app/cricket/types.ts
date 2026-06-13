export interface CricketTeam {
  name: string;
  shortName: string;
  tla: string;
  flagUrl: string;
}

export interface CricketMatch {
  id: number;
  tournament: string;
  gender: "men" | "women";
  status: "LIVE" | "FINISHED" | "UPCOMING";
  type: "T20" | "ODI" | "TEST";
  homeTeam: CricketTeam;
  awayTeam: CricketTeam;
  homeScore?: string;
  awayScore?: string;
  homeOvers?: string;
  awayOvers?: string;
  statusNote: string;
  dateStr: string;
  timeline?: (string | number)[];
  isInternational?: boolean;

  // Scraped run chase stats
  crr?: number | null;
  rrr?: number | null;
  requiredRuns?: number | null;
  remainingBalls?: number | null;
  leadRuns?: number | null;
  trailRuns?: number | null;
  target?: number | null;
  liveInning?: number | null;

  // Simulator fallbacks
  overs?: number;
  balls?: number;
}

export interface StandingRow {
  position: number;
  team: CricketTeam;
  played: number;
  won: number;
  lost: number;
  drawOrNr: number;
  points: number;
  pctOrNrr: string;
}

export interface StandingGroup {
  id: string;
  category: "men" | "women";
  title: string;
  rows: StandingRow[];
}

export interface TopPerformer {
  name: string;
  team: string;
  value: string;
  label: string;
}

export interface CricketData {
  matches: CricketMatch[];
  standings: StandingGroup[];
  performers: {
    batting: TopPerformer[];
    bowling: TopPerformer[];
  };
}
