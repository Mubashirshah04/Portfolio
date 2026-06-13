import { Metadata } from "next";
import CricketDashboard from "./CricketDashboard"; // Main client dashboard component
import React from "react";
import { CricketData, CricketMatch, CricketTeam } from "./types";
import { scrapeCricketData, getStandingsList, DEFAULT_PERFORMERS } from "../api/cricket/route";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Live Cricket Center - Scores, Schedules & Standings | Shah Insights",
  description: "Follow real-time Live Cricket scores, upcoming Men's and Women's match schedules, ICC World Cup fixtures, and dynamic points standings.",
  keywords: "live cricket score, cricket schedule, women world cup 2026, t20 world cup, cricket points table, live score, icc standings"
};

// Simulated data fallback in case live scraping fails or has no active matches
function getSimulatedFallbackData(): CricketData {
  const now = Date.now();
  const nowSec = Math.floor(now / 1000);

  const t20Loop = 2400;
  const t20Elapsed = nowSec % t20Loop;
  
  let match1Status: "LIVE" | "FINISHED" = "LIVE";
  let match1Note = "";
  let match1HomeScore = "165/7";
  let match1AwayScore = "0/0*";
  let match1Timeline: (string | number)[] = [];

  const teamInd: CricketTeam = { name: "India", shortName: "India", tla: "IND", flagUrl: "https://flagcdn.com/in.svg" };
  const teamPak: CricketTeam = { name: "Pakistan", shortName: "Pakistan", tla: "PAK", flagUrl: "https://flagcdn.com/pk.svg" };
  const teamAus: CricketTeam = { name: "Australia", shortName: "Australia", tla: "AUS", flagUrl: "https://flagcdn.com/au.svg" };
  const teamEng: CricketTeam = { name: "England", shortName: "England", tla: "ENG", flagUrl: "https://flagcdn.com/gb.svg" };
  const teamWI: CricketTeam = { name: "West Indies", shortName: "West Indies", tla: "WIN", flagUrl: "https://flagcdn.com/jm.svg" };
  const teamSA: CricketTeam = { name: "South Africa", shortName: "South Africa", tla: "RSA", flagUrl: "https://flagcdn.com/za.svg" };
  const teamSL: CricketTeam = { name: "Sri Lanka", shortName: "Sri Lanka", tla: "SRI", flagUrl: "https://flagcdn.com/lk.svg" };
  const teamNZ: CricketTeam = { name: "New Zealand", shortName: "New Zealand", tla: "NZL", flagUrl: "https://flagcdn.com/nz.svg" };
  const teamBD: CricketTeam = { name: "Bangladesh", shortName: "Bangladesh", tla: "BAN", flagUrl: "https://flagcdn.com/bd.svg" };
  const teamSCO: CricketTeam = { name: "Scotland", shortName: "Scotland", tla: "SCO", flagUrl: "https://flagcdn.com/gb-sct.svg" };

  if (t20Elapsed < 1200) {
    const oversNum = Math.floor(t20Elapsed / 60);
    const ballsNum = Math.min(5, Math.floor((t20Elapsed % 60) / 10));
    
    const baseRuns = Math.floor(oversNum * 7.9);
    const ballRunsTable = [0, 1, 1, 4, 0, 6];
    const runs = baseRuns + ballRunsTable.slice(0, ballsNum + 1).reduce((acc: number, val) => acc + val, 0);
    const wickets = Math.min(9, Math.floor(oversNum / 2.2));
    
    match1AwayScore = `${runs}/${wickets}*`;

    const target = 166;
    const reqRuns = target - runs;
    const ballsBowled = oversNum * 6 + ballsNum;
    const ballsLeft = 120 - ballsBowled;
    
    if (runs >= target) {
      match1Status = "FINISHED";
      match1Note = `Pakistan won by ${10 - wickets} wickets.`;
      match1AwayScore = `${runs}/${wickets}`;
    } else {
      match1Note = `Pakistan needs ${reqRuns} runs in ${ballsLeft} balls.`;
    }

    const outcomes = ["•", 1, 2, 4, "W", 6];
    match1Timeline = outcomes.slice(0, ballsNum + 1);
  } else {
    match1Status = "FINISHED";
    const PakScore = "162/9";
    match1AwayScore = PakScore;
    match1Note = "India won by 3 runs.";
    match1Timeline = [1, 2, "W", "•", 4, 1];
  }

  // Women's World Cup Live Match Simulation: Aus W vs Pak W
  const odiLoop = 3600;
  const odiElapsed = nowSec % odiLoop;

  let match2Status: "LIVE" | "FINISHED" = "LIVE";
  let match2Note = "";
  let match2HomeScore = "144/6";
  let match2AwayScore = "0/0*";
  let match2Timeline: (string | number)[] = [];

  if (odiElapsed < 3000) {
    const oversNum = Math.floor(odiElapsed / 150); // Fast cycle for live simulation
    const ballsNum = Math.min(5, Math.floor((odiElapsed % 150) / 25));

    const baseRuns = Math.floor(oversNum * 5.8);
    const ballRunsTable = [1, 0, 4, 1, "W", 2];
    const runs = baseRuns + ballRunsTable.slice(0, ballsNum + 1).reduce((acc: number, val) => {
      const runVal = typeof val === 'number' ? val : 0;
      return acc + runVal;
    }, 0);
    const wickets = Math.min(9, Math.floor(oversNum / 3.5));

    match2AwayScore = `${runs}/${wickets}*`;

    const target = 145;
    const reqRuns = target - runs;
    const ballsBowled = oversNum * 6 + ballsNum;
    const ballsLeft = 120 - ballsBowled;

    if (runs >= target) {
      match2Status = "FINISHED";
      match2Note = `Pakistan Women won by ${10 - wickets} wickets.`;
      match2AwayScore = `${runs}/${wickets}`;
    } else {
      match2Note = `Pakistan Women need ${reqRuns} runs in ${ballsLeft} balls.`;
    }

    const outcomes = ["•", 1, "•", 4, 1, 2];
    match2Timeline = outcomes.slice(0, ballsNum + 1);
  } else {
    match2Status = "FINISHED";
    match2AwayScore = "146/4";
    match2Note = "Pakistan Women won by 6 wickets.";
    match2Timeline = ["•", 4, 1, 6, "•", "W"];
  }

  const matches: CricketMatch[] = [
    {
      id: 882001,
      tournament: "ICC Men's T20 World Cup - Super 8s",
      gender: "men",
      status: match1Status,
      type: "T20",
      homeTeam: teamInd,
      awayTeam: teamPak,
      homeScore: match1HomeScore,
      awayScore: match1AwayScore,
      statusNote: match1Note,
      dateStr: "Live Simulated",
      timeline: match1Timeline,
      isInternational: true,
      requiredRuns: match1Status === "LIVE" ? 166 - (parseInt(match1AwayScore.split("/")[0]) || 0) : null,
      remainingBalls: match1Status === "LIVE" ? 120 - (Math.floor(t20Elapsed / 60) * 6 + Math.min(5, Math.floor((t20Elapsed % 60) / 10))) : null,
      target: 166,
      crr: match1Status === "LIVE" ? parseFloat(((parseInt(match1AwayScore.split("/")[0]) || 0) / Math.max(1, (Math.floor(t20Elapsed / 60) * 6 + Math.min(5, Math.floor((t20Elapsed % 60) / 10))) / 6)).toFixed(2)) : null,
      rrr: match1Status === "LIVE" ? parseFloat(((166 - (parseInt(match1AwayScore.split("/")[0]) || 0)) / Math.max(1, (120 - (Math.floor(t20Elapsed / 60) * 6 + Math.min(5, Math.floor((t20Elapsed % 60) / 10)))) / 6)).toFixed(2)) : null
    },
    {
      id: 882002,
      tournament: "ICC Women's T20 World Cup 2026",
      gender: "women",
      status: match2Status,
      type: "T20",
      homeTeam: { ...teamAus, name: "Australia Women", shortName: "Australia W" },
      awayTeam: { ...teamPak, name: "Pakistan Women", shortName: "Pakistan W" },
      homeScore: match2HomeScore,
      awayScore: match2AwayScore,
      statusNote: match2Note,
      dateStr: "Live Simulated",
      timeline: match2Timeline,
      isInternational: true,
      requiredRuns: match2Status === "LIVE" ? 145 - (parseInt(match2AwayScore.split("/")[0]) || 0) : null,
      remainingBalls: match2Status === "LIVE" ? 120 - (Math.floor(odiElapsed / 150) * 6 + Math.min(5, Math.floor((odiElapsed % 150) / 25))) : null,
      target: 145,
      crr: match2Status === "LIVE" ? parseFloat(((parseInt(match2AwayScore.split("/")[0]) || 0) / Math.max(1, (Math.floor(odiElapsed / 150) * 6 + Math.min(5, Math.floor((odiElapsed % 150) / 25))) / 6)).toFixed(2)) : null,
      rrr: match2Status === "LIVE" ? parseFloat(((145 - (parseInt(match2AwayScore.split("/")[0]) || 0)) / Math.max(1, (120 - (Math.floor(odiElapsed / 150) * 6 + Math.min(5, Math.floor((odiElapsed % 150) / 25)))) / 6)).toFixed(2)) : null
    },
    {
      id: 882003,
      tournament: "ICC Women's T20 World Cup 2026",
      gender: "women",
      status: "UPCOMING",
      type: "T20",
      homeTeam: { ...teamInd, name: "India Women", shortName: "India W" },
      awayTeam: { ...teamPak, name: "Pakistan Women", shortName: "Pakistan W" },
      statusNote: "Match scheduled / Group Stage Clash",
      dateStr: "June 14, 7:30 PM PST",
      isInternational: true
    },
    {
      id: 882004,
      tournament: "ICC Women's T20 World Cup 2026",
      gender: "women",
      status: "UPCOMING",
      type: "T20",
      homeTeam: { ...teamNZ, name: "New Zealand Women", shortName: "New Zealand W" },
      awayTeam: { ...teamWI, name: "West Indies Women", shortName: "West Indies W" },
      statusNote: "Match scheduled / Group B Clash",
      dateStr: "June 16, 7:30 PM PST",
      isInternational: true
    },
    {
      id: 882005,
      tournament: "ICC Women's T20 World Cup 2026",
      gender: "women",
      status: "UPCOMING",
      type: "T20",
      homeTeam: { ...teamEng, name: "England Women", shortName: "England W" },
      awayTeam: { ...teamSA, name: "South Africa Women", shortName: "South Africa W" },
      statusNote: "Match scheduled / Group B Clash",
      dateStr: "June 18, 7:30 PM PST",
      isInternational: true
    },
    {
      id: 882006,
      tournament: "ICC Women's T20 World Cup 2026",
      gender: "women",
      status: "FINISHED",
      type: "T20",
      homeTeam: { ...teamBD, name: "Bangladesh Women", shortName: "Bangladesh W" },
      awayTeam: { ...teamSCO, name: "Scotland Women", shortName: "Scotland W" },
      homeScore: "119/7",
      awayScore: "103/9",
      statusNote: "Bangladesh Women won by 16 runs.",
      dateStr: "Finished June 12",
      isInternational: true
    },
    {
      id: 882007,
      tournament: "Men's Test Series - Lord's",
      gender: "men",
      status: "UPCOMING",
      type: "TEST",
      homeTeam: teamEng,
      awayTeam: teamSA,
      statusNote: "Match starts tomorrow at 3:30 PM PST",
      dateStr: "June 15, 3:30 PM PST",
      isInternational: true
    }
  ];

  return { matches, standings: getStandingsList(), performers: DEFAULT_PERFORMERS };
}

export default async function CricketPage() {
  let cricketData: CricketData;
  let isDemo = false;

  try {
    cricketData = await scrapeCricketData();
    if (!cricketData || cricketData.matches.length === 0) {
      cricketData = getSimulatedFallbackData();
      isDemo = true;
    }
  } catch (err) {
    console.error("Failed to perform initial page cricket scrape, using simulation fallback:", err);
    cricketData = getSimulatedFallbackData();
    isDemo = true;
  }

  return (
    <CricketDashboard
      data={cricketData}
      isDemo={isDemo}
    />
  );
}
