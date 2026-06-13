import { NextResponse } from "next/server";
import { CricketData, CricketMatch, CricketTeam, StandingGroup, TopPerformer } from "../../cricket/types";

export const dynamic = "force-dynamic";

const MAJOR_TEAMS = new Set([
  "india", "pakistan", "australia", "england", "south africa", 
  "new zealand", "west indies", "sri lanka", "bangladesh", 
  "afghanistan", "ireland", "zimbabwe", "scotland", "netherlands", 
  "nepal", "united states", "usa", "oman", "canada", "uae", 
  "united arab emirates", "namibia"
]);

function isMajorTeam(teamName: string): boolean {
  const name = teamName.toLowerCase().replace(/women|women's|wmn/gi, "").trim();
  for (const major of MAJOR_TEAMS) {
    if (name === major || name.includes(major)) {
      return true;
    }
  }
  return false;
}

function getMatchPriority(match: CricketMatch): number {
  let score = 100; // Default lower priority for county/local matches
  
  const hMajor = isMajorTeam(match.homeTeam.name);
  const aMajor = isMajorTeam(match.awayTeam.name);
  const isInt = hMajor || aMajor;
  
  if (hMajor && aMajor) {
    score = 10; // Both are major teams
  } else if (isInt) {
    score = 25; // One is a major team
  }
  
  // Boost based on match status
  if (match.status === "LIVE") {
    score -= 5;
  } else if (match.status === "UPCOMING") {
    score += 1;
  } else if (match.status === "FINISHED") {
    score += 50; // Finished matches are lower priority
  }
  
  return score;
}

// Regex helper to parse RSS team score strings
function parseTeamScore(part: string) {
  const clean = part.replace(/\s+/g, ' ').trim();
  const regex = /^([A-Za-z0-9&\s'-]+?)(?:\s+(\d+(?:\/\d+)?(?:\s*&\s*\d+(?:\/\d+)?)?(?:\s*&\s*\d+(?:\/\d+)?)?))?\s*(\*)?$/;
  const match = clean.match(regex);
  if (!match) {
    return { name: clean, scoreStr: "", isActive: false };
  }
  return {
    name: match[1].trim(),
    scoreStr: match[2] || "",
    isActive: !!match[3]
  };
}

// Flags locator based on country name
function getFlagUrl(teamName: string): string {
  const name = teamName.toLowerCase();
  if (name.includes("india")) return "https://flagcdn.com/in.svg";
  if (name.includes("pakistan")) return "https://flagcdn.com/pk.svg";
  if (name.includes("australia")) return "https://flagcdn.com/au.svg";
  if (name.includes("england")) return "https://flagcdn.com/gb.svg";
  if (name.includes("new zealand") || name.includes("nz")) return "https://flagcdn.com/nz.svg";
  if (name.includes("south africa") || name.includes("sa")) return "https://flagcdn.com/za.svg";
  if (name.includes("west indies") || name.includes("wi")) return "https://flagcdn.com/jm.svg";
  if (name.includes("sri lanka") || name.includes("sl")) return "https://flagcdn.com/lk.svg";
  if (name.includes("bangladesh")) return "https://flagcdn.com/bd.svg";
  if (name.includes("afghanistan")) return "https://flagcdn.com/af.svg";
  if (name.includes("ireland")) return "https://flagcdn.com/ie.svg";
  if (name.includes("zimbabwe")) return "https://flagcdn.com/zw.svg";
  if (name.includes("netherlands")) return "https://flagcdn.com/nl.svg";
  if (name.includes("nepal")) return "https://flagcdn.com/np.svg";
  if (name.includes("scotland")) return "https://flagcdn.com/gb-sct.svg";
  if (name.includes("usa") || name.includes("united states")) return "https://flagcdn.com/us.svg";
  if (name.includes("uae") || name.includes("emirates")) return "https://flagcdn.com/ae.svg";
  if (name.includes("oman")) return "https://flagcdn.com/om.svg";
  if (name.includes("namibia")) return "https://flagcdn.com/na.svg";
  if (name.includes("canada")) return "https://flagcdn.com/ca.svg";
  return "https://flagcdn.com/un.svg";
}

// Generate Three-Letter Abbreviations dynamically
function getTla(teamName: string): string {
  const name = teamName.replace(/\s+Women/gi, "").trim();
  const words = name.split(/\s+/);
  if (words.length >= 3) {
    return (words[0][0] + words[1][0] + words[2][0]).toUpperCase();
  }
  if (words.length === 2) {
    if (words[0].toLowerCase() === "new" || words[0].toLowerCase() === "south" || words[0].toLowerCase() === "west") {
      return (words[0][0] + words[1].slice(0, 2)).toUpperCase();
    }
    return (words[0][0] + words[1][0] + "S").toUpperCase();
  }
  
  const upper = name.toUpperCase();
  if (upper.includes("INDIA")) return "IND";
  if (upper.includes("PAKISTAN")) return "PAK";
  if (upper.includes("AUSTRALIA")) return "AUS";
  if (upper.includes("ENGLAND")) return "ENG";
  if (upper.includes("NEW ZEALAND")) return "NZL";
  if (upper.includes("SOUTH AFRICA")) return "RSA";
  if (upper.includes("WEST INDIES")) return "WIN";
  if (upper.includes("SRI LANKA")) return "SRI";
  if (upper.includes("BANGLADESH")) return "BAN";
  if (upper.includes("AFGHANISTAN")) return "AFG";
  if (upper.includes("IRELAND")) return "IRE";
  if (upper.includes("ZIMBABWE")) return "ZIM";
  if (upper.includes("NETHERLANDS")) return "NED";
  if (upper.includes("NEPAL")) return "NEP";
  if (upper.includes("SCOTLAND")) return "SCO";
  if (upper.includes("UNITED STATES") || upper.includes("USA")) return "USA";
  if (upper.includes("CANADA")) return "CAN";
  
  return name.slice(0, 3).toUpperCase();
}

// Fetch helper with timeout racing to prevent hangs
async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = 4000): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return res;
  } catch (err) {
    clearTimeout(id);
    throw err;
  }
}

// Scraping function for LIVE matches to get NEXT_DATA
async function scrapeLiveMatchPage(matchUrl: string) {
  try {
    // Sanitize URL
    const cleanUrl = matchUrl.split("?")[0];
    const res = await fetchWithTimeout(cleanUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
      }
    }, 4000);

    if (!res.ok) return null;

    const html = await res.text();
    const nextDataMatch = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
    if (!nextDataMatch) return null;

    const nextDataJson = JSON.parse(nextDataMatch[1]);
    const match = nextDataJson?.props?.appPageProps?.data?.data?.match;
    if (!match) return null;

    const statusText = match.statusText || "";
    const statusData = match.statusData || {};
    const statusLangData = statusData.statusTextLangData || {};

    const teams = match.teams || [];
    const mappedTeams = teams.map((t: any) => {
      const isLive = !!t.isLive;
      const rawScore = t.score || "";
      const rawOvers = t.scoreInfo || "";
      return {
        name: t.team.name || "",
        abbreviation: t.team.abbreviation || getTla(t.team.name),
        isLive,
        score: rawScore + (isLive ? "*" : ""),
        overs: rawOvers.replace(/\s*ov\s*/i, "").trim(),
        flagUrl: t.team.imageUrl ? `https://www.espncricinfo.com${t.team.imageUrl}` : getFlagUrl(t.team.name)
      };
    });

    // Determine target runs: for limited overs chases, target is first inn runs + 1
    let target: number | null = null;
    const nonLiveTeam = mappedTeams.find((t: any) => !t.isLive);
    if (nonLiveTeam && nonLiveTeam.score) {
      const runsMatch = nonLiveTeam.score.replace("*", "").split("/")[0];
      const parsedRuns = parseInt(runsMatch);
      if (parsedRuns) {
        target = parsedRuns + 1;
      }
    }

    return {
      statusText,
      crr: statusLangData.crr || null,
      rrr: statusLangData.rrr || null,
      requiredRuns: statusLangData.requiredRuns || null,
      remainingBalls: statusLangData.remainingBalls || null,
      leadRuns: statusLangData.leadRuns || null,
      trailRuns: statusLangData.trailRuns || null,
      teams: mappedTeams,
      target,
      liveInning: match.liveInning
    };
  } catch (err) {
    console.warn("Failed scraping match page:", matchUrl, err);
    return null;
  }
}

// Standings details
export function getStandingsList(): StandingGroup[] {
  const teamAus: CricketTeam = { name: "Australia", shortName: "Australia", tla: "AUS", flagUrl: "https://flagcdn.com/au.svg" };
  const teamInd: CricketTeam = { name: "India", shortName: "India", tla: "IND", flagUrl: "https://flagcdn.com/in.svg" };
  const teamNZ: CricketTeam = { name: "New Zealand", shortName: "New Zealand", tla: "NZL", flagUrl: "https://flagcdn.com/nz.svg" };
  const teamEng: CricketTeam = { name: "England", shortName: "England", tla: "ENG", flagUrl: "https://flagcdn.com/gb.svg" };
  const teamSA: CricketTeam = { name: "South Africa", shortName: "South Africa", tla: "RSA", flagUrl: "https://flagcdn.com/za.svg" };
  const teamPak: CricketTeam = { name: "Pakistan", shortName: "Pakistan", tla: "PAK", flagUrl: "https://flagcdn.com/pk.svg" };
  const teamWI: CricketTeam = { name: "West Indies", shortName: "West Indies", tla: "WIN", flagUrl: "https://flagcdn.com/jm.svg" };
  const teamSL: CricketTeam = { name: "Sri Lanka", shortName: "Sri Lanka", tla: "SRI", flagUrl: "https://flagcdn.com/lk.svg" };
  const teamBD: CricketTeam = { name: "Bangladesh", shortName: "Bangladesh", tla: "BAN", flagUrl: "https://flagcdn.com/bd.svg" };
  const teamSCO: CricketTeam = { name: "Scotland", shortName: "Scotland", tla: "SCO", flagUrl: "https://flagcdn.com/gb-sct.svg" };

  return [
    {
      id: "women_t20_a",
      category: "women",
      title: "🏆 Women's T20 World Cup - Group A Standings",
      rows: [
        { position: 1, team: { ...teamAus, name: "Australia Women", shortName: "Australia W" }, played: 4, won: 4, lost: 0, drawOrNr: 0, points: 8, pctOrNrr: "+1.620" },
        { position: 2, team: { ...teamInd, name: "India Women", shortName: "India W" }, played: 4, won: 3, lost: 1, drawOrNr: 0, points: 6, pctOrNrr: "+0.840" },
        { position: 3, team: { ...teamNZ, name: "New Zealand Women", shortName: "New Zealand W" }, played: 4, won: 2, lost: 2, drawOrNr: 0, points: 4, pctOrNrr: "-0.120" },
        { position: 4, team: { ...teamPak, name: "Pakistan Women", shortName: "Pakistan W" }, played: 4, won: 1, lost: 3, drawOrNr: 0, points: 2, pctOrNrr: "-0.980" },
        { position: 5, team: { ...teamSL, name: "Sri Lanka Women", shortName: "Sri Lanka W" }, played: 4, won: 0, lost: 4, drawOrNr: 0, points: 0, pctOrNrr: "-1.240" }
      ]
    },
    {
      id: "women_t20_b",
      category: "women",
      title: "🏆 Women's T20 World Cup - Group B Standings",
      rows: [
        { position: 1, team: { ...teamEng, name: "England Women", shortName: "England W" }, played: 4, won: 4, lost: 0, drawOrNr: 0, points: 8, pctOrNrr: "+1.720" },
        { position: 2, team: { ...teamSA, name: "South Africa Women", shortName: "South Africa W" }, played: 4, won: 3, lost: 1, drawOrNr: 0, points: 6, pctOrNrr: "+1.120" },
        { position: 3, team: { ...teamWI, name: "West Indies Women", shortName: "West Indies W" }, played: 4, won: 2, lost: 2, drawOrNr: 0, points: 4, pctOrNrr: "+0.240" },
        { position: 4, team: { ...teamBD, name: "Bangladesh Women", shortName: "Bangladesh W" }, played: 4, won: 1, lost: 3, drawOrNr: 0, points: 2, pctOrNrr: "-0.840" },
        { position: 5, team: { ...teamSCO, name: "Scotland Women", shortName: "Scotland W" }, played: 4, won: 0, lost: 4, drawOrNr: 0, points: 0, pctOrNrr: "-1.980" }
      ]
    },
    {
      id: "men_wtc",
      category: "men",
      title: "🏆 ICC World Test Championship Standings",
      rows: [
        { position: 1, team: teamAus, played: 12, won: 8, lost: 3, drawOrNr: 1, points: 96, pctOrNrr: "66.67%" },
        { position: 2, team: teamInd, played: 13, won: 8, lost: 4, drawOrNr: 1, points: 98, pctOrNrr: "62.82%" },
        { position: 3, team: teamNZ, played: 10, won: 5, lost: 4, drawOrNr: 1, points: 64, pctOrNrr: "53.33%" },
        { position: 4, team: teamEng, played: 15, won: 7, lost: 7, drawOrNr: 1, points: 86, pctOrNrr: "47.78%" },
        { position: 5, team: teamSA, played: 9, won: 4, lost: 5, drawOrNr: 0, points: 48, pctOrNrr: "44.44%" }
      ]
    },
    {
      id: "women_odi",
      category: "women",
      title: "🏆 ICC Women's Championship (ODI) Standings",
      rows: [
        { position: 1, team: { ...teamAus, name: "Australia Women", shortName: "Australia W" }, played: 18, won: 15, lost: 2, drawOrNr: 1, points: 31, pctOrNrr: "+1.840" },
        { position: 2, team: { ...teamEng, name: "England Women", shortName: "England W" }, played: 18, won: 12, lost: 5, drawOrNr: 1, points: 25, pctOrNrr: "+0.920" },
        { position: 3, team: { ...teamInd, name: "India Women", shortName: "India W" }, played: 17, won: 11, lost: 5, drawOrNr: 1, points: 23, pctOrNrr: "+0.710" },
        { position: 4, team: { ...teamSA, name: "South Africa Women", shortName: "South Africa W" }, played: 18, won: 10, lost: 7, drawOrNr: 1, points: 21, pctOrNrr: "+0.210" },
        { position: 5, team: { ...teamNZ, name: "New Zealand Women", shortName: "New Zealand W" }, played: 18, won: 8, lost: 9, drawOrNr: 1, points: 17, pctOrNrr: "-0.450" }
      ]
    }
  ];
}

export const DEFAULT_PERFORMERS = {
  batting: [
    { name: "Virat Kohli", team: "IND", value: "765 Runs", label: "Avg: 95.6" },
    { name: "Travis Head", team: "AUS", value: "620 Runs", label: "Avg: 62.0" },
    { name: "Babar Azam", team: "PAK", value: "580 Runs", label: "Avg: 58.0" }
  ],
  bowling: [
    { name: "Mohammed Shami", team: "IND", value: "24 Wickets", label: "Econ: 4.8" },
    { name: "Adam Zampa", team: "AUS", value: "22 Wickets", label: "Econ: 5.2" },
    { name: "Shaheen Afridi", team: "PAK", value: "18 Wickets", label: "Econ: 5.1" }
  ]
};

// Main scraper logic that loads active scores
export async function scrapeCricketData(): Promise<CricketData> {
  const standings = getStandingsList();
  const matches: CricketMatch[] = [];

  try {
    const res = await fetch("http://static.espncricinfo.com/rss/livescores.xml", { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`ESPN Cricinfo RSS returned ${res.status}`);
    }
    const xml = await res.text();
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    const titleRegex = /<title>([\s\S]*?)<\/title>/;
    const guidRegex = /<guid>([\s\S]*?)<\/guid>/;
    const linkRegex = /<link>([\s\S]*?)<\/link>/;

    const allMatchesData: { matchUrl: string; rssMatch: CricketMatch }[] = [];
    let itemMatch;
    let index = 0;

    while ((itemMatch = itemRegex.exec(xml)) !== null) {
      const itemXml = itemMatch[1];
      const titleMatch = itemXml.match(titleRegex);
      const guidMatch = itemXml.match(guidRegex) || itemXml.match(linkRegex);

      if (!titleMatch) continue;

      let title = titleMatch[1].replace(/<!\[CDATA\[/, "").replace(/\]\]>/, "").trim();
      title = title.replace(/&amp;/g, "&");
      const link = guidMatch ? guidMatch[1].trim() : "";

      const parts = title.split(" v ");
      if (parts.length === 2) {
        const t1 = parseTeamScore(parts[0]);
        const t2 = parseTeamScore(parts[1]);

        const gender = (title.toLowerCase().includes("women") || title.toLowerCase().includes("wmn")) ? "women" : "men";
        
        let type: "T20" | "ODI" | "TEST" = "ODI";
        if (title.includes("&") || title.toLowerCase().includes("test") || title.includes(" v ") && (t1.scoreStr.includes("&") || t2.scoreStr.includes("&"))) {
          type = "TEST";
        } else if (title.toLowerCase().includes("t20") || title.toLowerCase().includes("t20i") || title.toLowerCase().includes("t20 blast") || title.toLowerCase().includes("trophy")) {
          type = "T20";
        }

        let status: "LIVE" | "FINISHED" | "UPCOMING" = "UPCOMING";
        let statusNote = "";

        // Determine if live based on title * asterisk
        const isLive = title.includes("*");

        if (isLive) {
          status = "LIVE";
          statusNote = t1.isActive ? `${t1.name} is batting.` : `${t2.name} is batting.`;
        } else if (t1.scoreStr && t2.scoreStr) {
          status = "FINISHED";
          statusNote = "Match finished.";
        } else {
          status = "UPCOMING";
          statusNote = "Match scheduled / yet to start.";
        }

        const homeScoreString = t1.scoreStr ? `${t1.scoreStr}${t1.isActive ? "*" : ""}` : undefined;
        const awayScoreString = t2.scoreStr ? `${t2.scoreStr}${t2.isActive ? "*" : ""}` : undefined;

        const rssMatch: CricketMatch = {
          id: 990000 + index,
          tournament: type === "TEST" ? "International Test Match" : type === "T20" ? "T20 Match" : "ODI Match",
          gender,
          status,
          type,
          homeTeam: {
            name: t1.name,
            shortName: t1.name,
            tla: getTla(t1.name),
            flagUrl: getFlagUrl(t1.name)
          },
          awayTeam: {
            name: t2.name,
            shortName: t2.name,
            tla: getTla(t2.name),
            flagUrl: getFlagUrl(t2.name)
          },
          homeScore: homeScoreString,
          awayScore: awayScoreString,
          statusNote,
          dateStr: "Live Feed",
          isInternational: isMajorTeam(t1.name) || isMajorTeam(t2.name)
        };

        allMatchesData.push({ matchUrl: link, rssMatch });
        index++;
      }
    }

    // Filter live matches that have URLs
    const liveMatches = allMatchesData.filter(m => m.rssMatch.status === "LIVE" && m.matchUrl);
    
    // Sort live matches by priority (ascending: lower score = higher priority)
    liveMatches.sort((a, b) => getMatchPriority(a.rssMatch) - getMatchPriority(b.rssMatch));

    const matchesToScrape = new Set<{ matchUrl: string; rssMatch: CricketMatch }>();
    const maxScrapes = 3;
    
    for (const m of liveMatches) {
      if (m.rssMatch.isInternational || matchesToScrape.size < maxScrapes) {
        matchesToScrape.add(m);
      }
    }

    // Group matching and execution
    const rawMatchPromises: { matchUrl: string; gender: "men" | "women"; type: "T20" | "ODI" | "TEST"; rssMatch: CricketMatch }[] = [];
    
    for (const m of allMatchesData) {
      if (m.rssMatch.status === "LIVE" && m.matchUrl && matchesToScrape.has(m)) {
        rawMatchPromises.push({
          matchUrl: m.matchUrl,
          gender: m.rssMatch.gender,
          type: m.rssMatch.type,
          rssMatch: m.rssMatch
        });
      } else {
        matches.push(m.rssMatch);
      }
    }

    // Run scraping requests in parallel
    if (rawMatchPromises.length > 0) {
      const scrapedResults = await Promise.all(
        rawMatchPromises.map(async (p) => {
          const detail = await scrapeLiveMatchPage(p.matchUrl);
          if (detail) {
            // Find matched team mappings
            const homeT = p.rssMatch.homeTeam;
            const awayT = p.rssMatch.awayTeam;

            // Try to align cricinfo scraped team details to correct home/away order
            let scrapedHome = detail.teams.find((t: any) => t.name.toLowerCase().includes(homeT.name.toLowerCase()) || homeT.name.toLowerCase().includes(t.name.toLowerCase()));
            let scrapedAway = detail.teams.find((t: any) => t.name.toLowerCase().includes(awayT.name.toLowerCase()) || awayT.name.toLowerCase().includes(t.name.toLowerCase()));

            // Fallbacks if mapping fails
            if (!scrapedHome) scrapedHome = detail.teams[0];
            if (!scrapedAway) scrapedAway = detail.teams[1];

            // Setup score with overs string if available
            const hScore = scrapedHome?.score || p.rssMatch.homeScore;
            const aScore = scrapedAway?.score || p.rssMatch.awayScore;

            const homeOvers = scrapedHome?.overs || undefined;
            const awayOvers = scrapedAway?.overs || undefined;

            const updatedMatch: CricketMatch = {
              ...p.rssMatch,
              homeTeam: {
                ...homeT,
                tla: scrapedHome?.abbreviation || homeT.tla,
                flagUrl: scrapedHome?.flagUrl || homeT.flagUrl
              },
              awayTeam: {
                ...awayT,
                tla: scrapedAway?.abbreviation || awayT.tla,
                flagUrl: scrapedAway?.flagUrl || awayT.flagUrl
              },
              homeScore: hScore,
              awayScore: aScore,
              homeOvers,
              awayOvers,
              statusNote: detail.statusText || p.rssMatch.statusNote,
              crr: detail.crr,
              rrr: detail.rrr,
              requiredRuns: detail.requiredRuns,
              remainingBalls: detail.remainingBalls,
              leadRuns: detail.leadRuns,
              trailRuns: detail.trailRuns,
              target: detail.target,
              liveInning: detail.liveInning
            };
            return updatedMatch;
          }
          return p.rssMatch;
        })
      );

      scrapedResults.forEach((m) => matches.push(m));
    }
  } catch (err) {
    console.error("Scraper API failed to fetch real scores. Serving fallbacks...", err);
    // Return empty list so client switches to fallback
  }

  // Sort matches by priority (International first, live first)
  matches.sort((a, b) => getMatchPriority(a) - getMatchPriority(b));

  return { matches, standings, performers: DEFAULT_PERFORMERS };
}

export async function GET() {
  try {
    const data = await scrapeCricketData();
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=12, stale-while-revalidate=5"
      }
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
