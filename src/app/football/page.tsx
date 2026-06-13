import { Metadata } from "next";
import FootballDashboard from "./FootballDashboard";
import React from "react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Live FIFA World Cup 2026™ Center - Standings & Matches | Shah Insights",
  description: "Get live FIFA World Cup 2026 standings, match schedules, results, and top scorers. Free, live, and automatically updated.",
  keywords: "fifa world cup 2026, world cup standings, world cup points table, live football scores, world cup groups, match schedules, top scorers"
};

// Mock fallback data structures in case API key is not set or rate-limited

const MOCK_WC = {
  standings: [
    {
      group: "Group A",
      table: [
        { position: 1, team: { id: 769, name: "Mexico", shortName: "Mexico", tla: "MEX", crest: "https://crests.football-data.org/769.svg" }, playedGames: 1, won: 1, draw: 0, lost: 0, points: 3, goalsFor: 2, goalsAgainst: 0, goalDifference: 2, form: "W" },
        { position: 2, team: { id: 772, name: "South Korea", shortName: "South Korea", tla: "KOR", crest: "https://crests.football-data.org/772.svg" }, playedGames: 1, won: 1, draw: 0, lost: 0, points: 3, goalsFor: 2, goalsAgainst: 1, goalDifference: 1, form: "W" },
        { position: 3, team: { id: 761, name: "Czechia", shortName: "Czechia", tla: "CZE", crest: "https://crests.football-data.org/761.svg" }, playedGames: 1, won: 0, draw: 0, lost: 1, points: 0, goalsFor: 1, goalsAgainst: 2, goalDifference: -1, form: "L" },
        { position: 4, team: { id: 780, name: "South Africa", shortName: "South Africa", tla: "RSA", crest: "https://crests.football-data.org/780.svg" }, playedGames: 1, won: 0, draw: 0, lost: 1, points: 0, goalsFor: 0, goalsAgainst: 2, goalDifference: -2, form: "L" }
      ]
    },
    {
      group: "Group B",
      table: [
        { position: 1, team: { id: 776, name: "Canada", shortName: "Canada", tla: "CAN", crest: "https://crests.football-data.org/776.svg" }, playedGames: 1, won: 0, draw: 1, lost: 0, points: 1, goalsFor: 1, goalsAgainst: 1, goalDifference: 0, form: "D" },
        { position: 2, team: { id: 760, name: "Bosnia and Herzegovina", shortName: "Bosnia", tla: "BIH", crest: "https://crests.football-data.org/760.svg" }, playedGames: 1, won: 0, draw: 1, lost: 0, points: 1, goalsFor: 1, goalsAgainst: 1, goalDifference: 0, form: "D" },
        { position: 3, team: { id: 788, name: "Switzerland", shortName: "Switzerland", tla: "SUI", crest: "https://crests.football-data.org/788.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 4, team: { id: 8030, name: "Qatar", shortName: "Qatar", tla: "QAT", crest: "https://crests.football-data.org/8030.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" }
      ]
    },
    {
      group: "Group C",
      table: [
        { position: 1, team: { id: 764, name: "Brazil", shortName: "Brazil", tla: "BRA", crest: "https://crests.football-data.org/764.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 2, team: { id: 778, name: "Morocco", shortName: "Morocco", tla: "MAR", crest: "https://crests.football-data.org/778.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 3, team: { id: 774, name: "Haiti", shortName: "Haiti", tla: "HAI", crest: "https://crests.football-data.org/774.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 4, team: { id: 785, name: "Scotland", shortName: "Scotland", tla: "SCO", crest: "https://crests.football-data.org/785.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" }
      ]
    },
    {
      group: "Group D",
      table: [
        { position: 1, team: { id: 771, name: "USA", shortName: "USA", tla: "USA", crest: "https://crests.football-data.org/771.svg" }, playedGames: 1, won: 1, draw: 0, lost: 0, points: 3, goalsFor: 4, goalsAgainst: 1, goalDifference: 3, form: "W" },
        { position: 2, team: { id: 782, name: "Türkiye", shortName: "Türkiye", tla: "TUR", crest: "https://crests.football-data.org/782.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 3, team: { id: 779, name: "Australia", shortName: "Australia", tla: "AUS", crest: "https://crests.football-data.org/779.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 4, team: { id: 768, name: "Paraguay", shortName: "Paraguay", tla: "PAR", crest: "https://crests.football-data.org/768.svg" }, playedGames: 1, won: 0, draw: 0, lost: 1, points: 0, goalsFor: 1, goalsAgainst: 4, goalDifference: -3, form: "L" }
      ]
    },
    {
      group: "Group E",
      table: [
        { position: 1, team: { id: 759, name: "Germany", shortName: "Germany", tla: "GER", crest: "https://crests.football-data.org/759.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 2, team: { id: 791, name: "Curaçao", shortName: "Curaçao", tla: "CUW", crest: "https://crests.football-data.org/791.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 3, team: { id: 783, name: "Ivory Coast", shortName: "Ivory Coast", tla: "CIV", crest: "https://crests.football-data.org/783.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 4, team: { id: 766, name: "Ecuador", shortName: "Ecuador", tla: "ECU", crest: "https://crests.football-data.org/766.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" }
      ]
    },
    {
      group: "Group F",
      table: [
        { position: 1, team: { id: 762, name: "Netherlands", shortName: "Netherlands", tla: "NED", crest: "https://crests.football-data.org/762.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 2, team: { id: 770, name: "Japan", shortName: "Japan", tla: "JPN", crest: "https://crests.football-data.org/770.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 3, team: { id: 763, name: "Sweden", shortName: "Sweden", tla: "SWE", crest: "https://crests.football-data.org/763.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 4, team: { id: 777, name: "Tunisia", shortName: "Tunisia", tla: "TUN", crest: "https://crests.football-data.org/777.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" }
      ]
    },
    {
      group: "Group G",
      table: [
        { position: 1, team: { id: 758, name: "Belgium", shortName: "Belgium", tla: "BEL", crest: "https://crests.football-data.org/758.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 2, team: { id: 781, name: "Egypt", shortName: "Egypt", tla: "EGY", crest: "https://crests.football-data.org/781.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 3, team: { id: 775, name: "Iran", shortName: "Iran", tla: "IRN", crest: "https://crests.football-data.org/775.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 4, team: { id: 773, name: "New Zealand", shortName: "New Zealand", tla: "NZL", crest: "https://crests.football-data.org/773.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" }
      ]
    },
    {
      group: "Group H",
      table: [
        { position: 1, team: { id: 760, name: "Spain", shortName: "Spain", tla: "ESP", crest: "https://crests.football-data.org/760.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 2, team: { id: 789, name: "Cabo Verde", shortName: "Cabo Verde", tla: "CPV", crest: "https://crests.football-data.org/789.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 3, team: { id: 8025, name: "Saudi Arabia", shortName: "Saudi Arabia", tla: "KSA", crest: "https://crests.football-data.org/8025.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 4, team: { id: 767, name: "Uruguay", shortName: "Uruguay", tla: "URU", crest: "https://crests.football-data.org/767.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" }
      ]
    },
    {
      group: "Group I",
      table: [
        { position: 1, team: { id: 770, name: "France", shortName: "France", tla: "FRA", crest: "https://crests.football-data.org/770.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 2, team: { id: 779, name: "Senegal", shortName: "Senegal", tla: "SEN", crest: "https://crests.football-data.org/779.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 3, team: { id: 8020, name: "Iraq", shortName: "Iraq", tla: "IRQ", crest: "https://crests.football-data.org/8020.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 4, team: { id: 761, name: "Norway", shortName: "Norway", tla: "NOR", crest: "https://crests.football-data.org/761.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" }
      ]
    },
    {
      group: "Group J",
      table: [
        { position: 1, team: { id: 762, name: "Argentina", shortName: "Argentina", tla: "ARG", crest: "https://crests.football-data.org/762.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 2, team: { id: 782, name: "Algeria", shortName: "Algeria", tla: "ALG", crest: "https://crests.football-data.org/782.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 3, team: { id: 757, name: "Austria", shortName: "Austria", tla: "AUT", crest: "https://crests.football-data.org/757.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 4, team: { id: 8035, name: "Jordan", shortName: "Jordan", tla: "JOR", crest: "https://crests.football-data.org/8035.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" }
      ]
    },
    {
      group: "Group K",
      table: [
        { position: 1, team: { id: 765, name: "Portugal", shortName: "Portugal", tla: "POR", crest: "https://crests.football-data.org/765.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 2, team: { id: 784, name: "DR Congo", shortName: "DR Congo", tla: "COD", crest: "https://crests.football-data.org/784.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 3, team: { id: 8040, name: "Uzbekistan", shortName: "Uzbekistan", tla: "UZB", crest: "https://crests.football-data.org/8040.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 4, team: { id: 763, name: "Colombia", shortName: "Colombia", tla: "COL", crest: "https://crests.football-data.org/763.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" }
      ]
    },
    {
      group: "Group L",
      table: [
        { position: 1, team: { id: 757, name: "England", shortName: "England", tla: "ENG", crest: "https://crests.football-data.org/757.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 2, team: { id: 768, name: "Croatia", shortName: "Croatia", tla: "CRO", crest: "https://crests.football-data.org/768.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 3, team: { id: 775, name: "Ghana", shortName: "Ghana", tla: "GHA", crest: "https://crests.football-data.org/775.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" },
        { position: 4, team: { id: 774, name: "Panama", shortName: "Panama", tla: "PAN", crest: "https://crests.football-data.org/774.svg" }, playedGames: 0, won: 0, draw: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, form: "" }
      ]
    }
  ],
  scorers: [
    { player: { id: 131040, name: "Folarin Balogun" }, team: { id: 771, name: "United States", shortName: "USA", tla: "USA", crest: "https://crests.football-data.org/usa.svg" }, goals: 2 },
    { player: { id: 77610, name: "Cyle Larin" }, team: { id: 776, name: "Canada", shortName: "Canada", tla: "CAN", crest: "https://crests.football-data.org/776.svg" }, goals: 1 },
    { player: { id: 131041, name: "Giovanni Reyna" }, team: { id: 771, name: "United States", shortName: "USA", tla: "USA", crest: "https://crests.football-data.org/usa.svg" }, goals: 1 },
    { player: { id: 77210, name: "Hwang Hee-chan" }, team: { id: 772, name: "South Korea", shortName: "South Korea", tla: "KOR", crest: "https://crests.football-data.org/772.svg" }, goals: 1 }
  ],
  matches: [
    { id: 537331, utcDate: "2026-06-11T20:00:00Z", status: "FINISHED", matchday: 1, stage: "GROUP_STAGE", group: "Group A", homeTeam: { id: 769, name: "Mexico", shortName: "Mexico", crest: "https://crests.football-data.org/769.svg" }, awayTeam: { id: 780, name: "South Africa", shortName: "South Africa", crest: "https://crests.football-data.org/780.svg" }, score: { fullTime: { home: 2, away: 0 } } },
    { id: 537332, utcDate: "2026-06-11T23:30:00Z", status: "FINISHED", matchday: 1, stage: "GROUP_STAGE", group: "Group A", homeTeam: { id: 772, name: "South Korea", shortName: "South Korea", crest: "https://crests.football-data.org/772.svg" }, awayTeam: { id: 761, name: "Czechia", shortName: "Czechia", crest: "https://crests.football-data.org/761.svg" }, score: { fullTime: { home: 2, away: 1 } } },
    { id: 537333, utcDate: "2026-06-12T18:00:00Z", status: "FINISHED", matchday: 1, stage: "GROUP_STAGE", group: "Group B", homeTeam: { id: 776, name: "Canada", shortName: "Canada", crest: "https://crests.football-data.org/776.svg" }, awayTeam: { id: 760, name: "Bosnia and Herzegovina", shortName: "Bosnia", crest: "https://crests.football-data.org/760.svg" }, score: { fullTime: { home: 1, away: 1 } } },
    { id: 537334, utcDate: "2026-06-13T19:00:00Z", status: "TIMED", matchday: 1, stage: "GROUP_STAGE", group: "Group B", homeTeam: { id: 8030, name: "Qatar", shortName: "Qatar", crest: "https://crests.football-data.org/8030.svg" }, awayTeam: { id: 788, name: "Switzerland", shortName: "Switzerland", crest: "https://crests.football-data.org/788.svg" } },
    { id: 537335, utcDate: "2026-06-12T02:00:00Z", status: "FINISHED", matchday: 1, stage: "GROUP_STAGE", group: "Group D", homeTeam: { id: 771, name: "USA", shortName: "USA", crest: "https://crests.football-data.org/771.svg" }, awayTeam: { id: 768, name: "Paraguay", shortName: "Paraguay", crest: "https://crests.football-data.org/768.svg" }, score: { fullTime: { home: 4, away: 1 } } }
  ]
};

// Helper function to fetch data from football-data.org with rate limit monitoring
async function fetchWithRateLimit(url: string, headers: HeadersInit) {
  const res = await fetch(url, { headers, next: { revalidate: 3600 } });
  
  const limit = res.headers.get("X-Requests-Available-Minute");
  const reset = res.headers.get("X-RequestCounter-Reset");
  
  if (limit !== null) {
    console.log(`[Football API] URL: ${url.split('/').slice(-2).join('/')} | Remaining Requests/Min: ${limit} | Reset in: ${reset}s`);
  }

  if (res.status === 429) {
    console.warn(`[Football API] Rate limit hit (429) for ${url}. Reset in ${reset}s.`);
    throw new Error(`Rate limit exceeded (429). Reset in ${reset}s.`);
  }

  if (!res.ok) {
    throw new Error(`HTTP error ${res.status} for URL: ${url}`);
  }

  return res.json();
}

async function fetchLeagueData(leagueCode: string) {
  const apiKey = process.env.FOOTBALL_API_KEY;
  
  if (!apiKey) {
    throw new Error("No API key configured.");
  }

  const base = "https://api.football-data.org/v4";
  
  const headers = {
    "X-Auth-Token": apiKey.trim()
  };

  try {
    // For Cup tournaments like WC, we need to inspect the query or check if there is an alternative endpoint
    // Standard endpoints: /competitions/{competitionCode}/standings, /competitions/{competitionCode}/scorers, /competitions/{competitionCode}/matches
    
    // We execute these sequentially to avoid bursting parallel requests and hitting rate limits too quickly
    const standings = await fetchWithRateLimit(`${base}/competitions/${leagueCode}/standings`, headers);
    
    // Add a short delay (100ms) to prevent hitting rate limiting burst guards
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Scorers path: /competitions/{competitionCode}/scorers
    const scorersData = await fetchWithRateLimit(`${base}/competitions/${leagueCode}/scorers?limit=5`, headers);
    
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Matches path: /competitions/{competitionCode}/matches. For WC we might want current matchdays or recent status
    // If WC is active, we can fetch live or scheduled matches
    const matchesUrl = leagueCode === "WC" 
      ? `${base}/competitions/${leagueCode}/matches?limit=10`
      : `${base}/competitions/${leagueCode}/matches?status=SCHEDULED&limit=3`;
      
    const matchesData = await fetchWithRateLimit(matchesUrl, headers);

    return {
      standings: standings.standings || [],
      scorers: scorersData.scorers || [],
      matches: matchesData.matches || []
    };
  } catch (err) {
    console.error(`Error loading league data for ${leagueCode}:`, err);
    throw err;
  }
}

export default async function FootballPage() {
  let wcData = MOCK_WC;
  let isDemo = true;

  if (process.env.FOOTBALL_API_KEY) {
    try {
      console.log("[Football API] Fetching live FIFA World Cup data...");
      const wc = await fetchLeagueData("WC");
      
      wcData = wc;
      isDemo = false;
      console.log("Football-Data.org API parsed successfully for World Cup.");
    } catch (e) {
      console.warn("API Sync failed, rendering premium fallback mock World Cup stats.", e);
      isDemo = true;
    }
  }

  return (
    <FootballDashboard 
      wc={wcData}
      isDemo={isDemo} 
    />
  );
}
