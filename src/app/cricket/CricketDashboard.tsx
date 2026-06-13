"use client";

import React, { useState, useEffect } from "react";
import styles from "./cricket.module.css";
import { CricketData, CricketMatch } from "./types";
import { getMatchDetails } from "./matchDetails";

interface CricketDashboardProps {
  data: CricketData;
  isDemo: boolean;
}

export default function CricketDashboard({ data: initialData, isDemo: initialIsDemo }: CricketDashboardProps) {
  const [activeTab, setActiveTab] = useState<"featured" | "all" | "womens_wc" | "men" | "women" | "upcoming" | "finished">("featured");
  const [activeStandingsTab, setActiveStandingsTab] = useState<string>("women_t20_a"); // Default to active Women's T20 World Cup Group A
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [fade, setFade] = useState(false);
  const [matches, setMatches] = useState<CricketMatch[]>([]);
  const [isDemoState, setIsDemoState] = useState(initialIsDemo);
  const [standings, setStandings] = useState(initialData.standings);
  const [performers, setPerformers] = useState(initialData.performers);
  const [selectedMatch, setSelectedMatch] = useState<CricketMatch | null>(null);
  const [activeModalTab, setActiveModalTab] = useState<"summary" | "preview" | "stats" | "news" | "squads" | "table" | "videos" | "photos">("summary");

  useEffect(() => {
    // 1.8 seconds of loader animation, followed by 400ms fade-out transition
    const fadeTimer = setTimeout(() => setFade(true), 1800);
    const loadTimer = setTimeout(() => setLoading(false), 2200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(loadTimer);
    };
  }, []);

  // Initialize matches state and estimate starting overs based on current scores
  useEffect(() => {
    const initializedMatches = initialData.matches.map(m => {
      if (m.status === "LIVE" && !m.homeOvers && !m.awayOvers) {
        const isHome = m.homeScore?.endsWith("*");
        const scoreStr = isHome ? m.homeScore : m.awayScore;
        
        let startOvers = 0;
        if (scoreStr) {
          const runs = parseInt(scoreStr.replace("*", "").split("/")[0]) || 0;
          if (m.type === "T20") {
            startOvers = Math.min(19, Math.floor(runs / 7.6));
          } else if (m.type === "ODI") {
            startOvers = Math.min(49, Math.floor(runs / 5.2));
          } else {
            startOvers = Math.floor(runs / 3.4);
          }
        }
        
        return {
          ...m,
          overs: startOvers,
          balls: 0,
          timeline: m.timeline || []
        };
      }
      return m;
    });
    setMatches(initializedMatches);
    setStandings(initialData.standings);
    setPerformers(initialData.performers);
  }, [initialData]);

  // Dynamic Polling for Live Scores from /api/cricket
  useEffect(() => {
    const pollInterval = setInterval(async () => {
      try {
        const res = await fetch("/api/cricket");
        if (res.ok) {
          const freshData: CricketData = await res.json();
          if (freshData && freshData.matches && freshData.matches.length > 0) {
            // Check if we got real live feed or simulator fallback
            const hasRealLive = freshData.matches.some(m => m.dateStr === "Live Feed");
            
            setMatches(prevMatches => {
              // Merge live scores from API
              return freshData.matches.map(freshMatch => {
                const prevMatch = prevMatches.find(pm => pm.id === freshMatch.id || (pm.homeTeam.name === freshMatch.homeTeam.name && pm.awayTeam.name === freshMatch.awayTeam.name));
                if (freshMatch.status === "LIVE" && !hasRealLive) {
                  // Keep client simulator states for demo matches
                  return {
                    ...freshMatch,
                    overs: prevMatch?.overs ?? freshMatch.overs,
                    balls: prevMatch?.balls ?? freshMatch.balls,
                    timeline: prevMatch?.timeline ?? freshMatch.timeline
                  };
                }
                return freshMatch;
              });
            });

            setIsDemoState(!hasRealLive);
            if (freshData.standings) setStandings(freshData.standings);
            if (freshData.performers) setPerformers(freshData.performers);
          }
        }
      } catch (err) {
        console.warn("Error polling live cricket data:", err);
      }
    }, 15000);

    return () => clearInterval(pollInterval);
  }, []);

  // Client-side real-time ball-by-ball score simulator ticker (ONLY for Demo mode matches)
  useEffect(() => {
    const timer = setInterval(() => {
      setMatches(prevMatches => {
        return prevMatches.map(match => {
          if (match.status !== "LIVE") return match;
          
          // DO NOT run simulator modifications if it's the real live cricinfo scraper feed
          if (!isDemoState) {
            // Pulse batting timeline dot dynamically to show active page
            if (match.timeline && match.timeline.length > 0) {
              const rotatedTimeline = [...match.timeline.slice(1), match.timeline[0]];
              return { ...match, timeline: rotatedTimeline };
            }
            return match;
          }

          const isHomeBatting = match.homeScore?.endsWith("*");
          const isAwayBatting = match.awayScore?.endsWith("*");

          if (!isHomeBatting && !isAwayBatting) return match;

          // Decide ball outcome
          const rand = Math.random();
          let outcome: string | number = "•";
          if (rand < 0.38) outcome = "•";
          else if (rand < 0.72) outcome = 1;
          else if (rand < 0.83) outcome = 2;
          else if (rand < 0.91) outcome = 4; // Boundary 4!
          else if (rand < 0.95) outcome = 6; // Sixer 6!
          else outcome = "W"; // Wicket!

          // Parse current runs and wickets
          const activeScoreStr = isHomeBatting ? match.homeScore : match.awayScore;
          if (!activeScoreStr) return match;

          const scoreParts = activeScoreStr.replace("*", "").split("/");
          let runs = parseInt(scoreParts[0]) || 0;
          let wickets = parseInt(scoreParts[1]) || 0;

          if (outcome === "W") {
            wickets = Math.min(10, wickets + 1);
          } else if (typeof outcome === "number") {
            runs += outcome;
          }

          let currentOvers = match.overs || 0;
          let currentBalls = match.balls || 0;

          currentBalls += 1;
          if (currentBalls >= 6) {
            currentBalls = 0;
            currentOvers += 1;
          }

          const newScoreStr = `${runs}/${wickets}*`;
          const newOversStr = `${currentOvers}.${currentBalls}`;
          const outcomeText = outcome === "W" ? "OUT!" : outcome === "•" ? "Dot" : `${outcome} run(s)`;

          // For simulated mode, update target details
          let reqRuns = match.requiredRuns;
          let ballsLeft = match.remainingBalls;
          if (match.target) {
            reqRuns = Math.max(0, match.target - runs);
            ballsLeft = Math.max(0, (match.remainingBalls ?? 120) - 1);
          }

          let updatedMatch = {
            ...match,
            homeScore: isHomeBatting ? newScoreStr : match.homeScore,
            awayScore: isAwayBatting ? newScoreStr : match.awayScore,
            homeOvers: isHomeBatting ? newOversStr : match.homeOvers,
            awayOvers: isAwayBatting ? newOversStr : match.awayOvers,
            overs: currentOvers,
            balls: currentBalls,
            requiredRuns: reqRuns,
            remainingBalls: ballsLeft,
            crr: parseFloat((runs / Math.max(1, (currentOvers * 6 + currentBalls) / 6)).toFixed(2)),
            rrr: ballsLeft && ballsLeft > 0 && reqRuns ? parseFloat(((reqRuns) / (ballsLeft / 6)).toFixed(2)) : 0,
            timeline: currentBalls === 1 ? [outcome] : [...(match.timeline || []), outcome],
            statusNote: `${isHomeBatting ? match.homeTeam.name : match.awayTeam.name} needs ${reqRuns} runs in ${ballsLeft} balls. Last ball: ${outcomeText}`
          };

          // Innings/Match finish check
          const isT20Ended = match.type === "T20" && currentOvers >= 20;
          const isOdiEnded = match.type === "ODI" && currentOvers >= 50;

          if (wickets === 10 || isT20Ended || isOdiEnded || (match.target && runs >= match.target)) {
            const finalScore = `${runs}/${wickets}`;
            const winner = runs >= (match.target ?? 999) ? (isHomeBatting ? match.homeTeam.name : match.awayTeam.name) : (isHomeBatting ? match.awayTeam.name : match.homeTeam.name);
            updatedMatch = {
              ...updatedMatch,
              status: "FINISHED",
              homeScore: isHomeBatting ? finalScore : match.homeScore,
              awayScore: isAwayBatting ? finalScore : match.awayScore,
              requiredRuns: null,
              remainingBalls: null,
              statusNote: runs >= (match.target ?? 999) 
                ? `${winner} won by ${10 - wickets} wickets.` 
                : `${winner} won the match.`
            };
          }

          return updatedMatch;
        });
      });
    }, 7000);

    return () => clearInterval(timer);
  }, [isDemoState]);

  const getFilteredMatches = () => {
    let filtered = matches;

    // Tab filtering
    if (activeTab === "featured") {
      filtered = filtered.filter(m => m.isInternational);
    } else if (activeTab === "womens_wc") {
      filtered = filtered.filter(m => m.tournament.toLowerCase().includes("women's t20 world cup") || m.tournament.toLowerCase().includes("women's wc"));
    } else if (activeTab === "men") {
      filtered = filtered.filter(m => m.gender === "men");
    } else if (activeTab === "women") {
      filtered = filtered.filter(m => m.gender === "women");
    } else if (activeTab === "upcoming") {
      filtered = filtered.filter(m => m.status === "UPCOMING");
    } else if (activeTab === "finished") {
      filtered = filtered.filter(m => m.status === "FINISHED");
    }

    // Search query filtering
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        m =>
          m.homeTeam.name.toLowerCase().includes(query) ||
          m.homeTeam.shortName.toLowerCase().includes(query) ||
          m.homeTeam.tla.toLowerCase().includes(query) ||
          m.awayTeam.name.toLowerCase().includes(query) ||
          m.awayTeam.shortName.toLowerCase().includes(query) ||
          m.awayTeam.tla.toLowerCase().includes(query) ||
          m.tournament.toLowerCase().includes(query)
      );
    }

    return filtered;
  };

  const filteredMatches = getFilteredMatches();

  // Group filtered matches by tournament (Cricinfo style)
  const getGroupedMatches = (matchesList: CricketMatch[]) => {
    const groups: { [key: string]: CricketMatch[] } = {};
    matchesList.forEach(m => {
      if (!groups[m.tournament]) {
        groups[m.tournament] = [];
      }
      groups[m.tournament].push(m);
    });
    return groups;
  };

  const groupedMatches = getGroupedMatches(filteredMatches);

  // Filter matches for the top scrolling scores ticker
  // Displays all LIVE matches + upcoming international matches
  const getTickerMatches = () => {
    return matches.filter(m => m.status === "LIVE" || (m.status === "UPCOMING" && m.isInternational));
  };

  const tickerMatches = getTickerMatches();

  const getActiveStandings = () => {
    return standings.find(s => s.id === activeStandingsTab);
  };

  const activeStandings = getActiveStandings();

  const getBallClass = (ball: string | number) => {
    if (ball === "W") return styles.ballWicket;
    if (ball === 4) return styles.ballFour;
    if (ball === 6) return styles.ballSix;
    return "";
  };

  return (
    <div className={styles.container}>
      {/* Cinematic Loader Screen */}
      {loading && (
        <div className={`${styles.loaderOverlay} ${fade ? styles.loaderFadeOut : ""}`}>
          <div className={styles.loaderContent}>
            <div className={styles.ballContainer}>
              <svg className={styles.loaderBall} viewBox="0 0 100 100" width="140" height="140">
                <defs>
                  <radialGradient id="cricketRed" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#ff4d4d" />
                    <stop offset="45%" stopColor="#cc0000" />
                    <stop offset="85%" stopColor="#800000" />
                    <stop offset="100%" stopColor="#460000" />
                  </radialGradient>
                  <radialGradient id="ballGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="50" cy="50" r="45" fill="url(#ballGlow)" className={styles.glowPulse} />
                <circle cx="50" cy="50" r="32" fill="url(#cricketRed)" />
                <path d="M50 18 C56 30 56 70 50 82" fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="3,2" strokeLinecap="round" />
                <path d="M49 18 C55 30 55 70 49 82" fill="none" stroke="#00f0ff" strokeWidth="1" strokeOpacity="0.3" />
                <path d="M51 18 C57 30 57 70 51 82" fill="none" stroke="#00f0ff" strokeWidth="1" strokeOpacity="0.3" />
              </svg>
            </div>
            <h2 className={styles.loaderTitle}>LIVE CRICKET CENTER</h2>
            <div className={styles.subLoaderText}>MEN &nbsp;•&nbsp; WOMEN &nbsp;•&nbsp; WORLDCUPS</div>
            <div className={styles.progressBarWrapper}>
              <div className={styles.progressBar}></div>
            </div>
            <div className={styles.loaderStatus}>Syncing dynamic score commentary...</div>
          </div>
        </div>
      )}

      {/* Header Banner */}
      <header className={styles.header}>
        <h1 className={styles.title}>
          🏏 <span className={styles.gradientText}>Live Cricket Center</span>
        </h1>
        <p style={{ color: "#9ca3af", fontSize: "14px", margin: "0 0 16px 0" }}>
          Real-time score updates, ball-by-ball analysis, upcoming schedules, and tournament standings.
        </p>

        {isDemoState ? (
          <span className={`${styles.badge} ${styles.badgeDemo}`}>
            <span className={styles.pulseDot}></span>
            Live Simulator (Refreshes instantly ball-by-ball)
          </span>
        ) : (
          <span className={`${styles.badge} ${styles.badgeLive}`}>
            <span className={styles.pulseDot}></span>
            Live Feed (Syncing live cricinfo data every 15s)
          </span>
        )}
      </header>

      {/* Top Match Ticker (Cricinfo Style) */}
      {tickerMatches.length > 0 && (
        <div className={styles.tickerContainer}>
          <div className={styles.tickerTitle}>
            <span className={styles.pulseDot} style={{ backgroundColor: "#ef4444" }}></span>
            Live & Featured Matches Ticker
          </div>
          <div className={styles.tickerWrapper}>
            {tickerMatches.map(match => (
              <div
                key={match.id}
                className={styles.tickerCard}
                onClick={() => {
                  setSelectedMatch(match);
                  setActiveModalTab(match.status === "UPCOMING" ? "preview" : "summary");
                }}
              >
                <div className={styles.tickerMeta}>
                  <span>{match.type} • {match.gender === "women" ? "Women" : "Men"}</span>
                  {match.status === "LIVE" ? (
                    <span className={styles.liveBadge} style={{ fontSize: "8px", padding: "1px 5px", border: "none" }}>LIVE</span>
                  ) : (
                    <span className={styles.upcomingBadge} style={{ fontSize: "8px", padding: "1px 5px" }}>UPCOMING</span>
                  )}
                </div>
                <div className={styles.tickerTeams}>
                  <div className={styles.tickerTeamRow}>
                    <span className={styles.tickerTeamInfo}>
                      <img src={match.homeTeam.flagUrl} alt="" style={{ width: 16, height: 10, borderRadius: 1, objectFit: "cover" }} />
                      {match.homeTeam.tla}
                      {match.homeScore?.endsWith("*") && <span style={{ color: "#ef4444", fontSize: "10px" }}>🏏</span>}
                    </span>
                    <span className={styles.tickerRuns}>{match.homeScore?.replace("*", "") || "-"}</span>
                  </div>
                  <div className={styles.tickerTeamRow}>
                    <span className={styles.tickerTeamInfo}>
                      <img src={match.awayTeam.flagUrl} alt="" style={{ width: 16, height: 10, borderRadius: 1, objectFit: "cover" }} />
                      {match.awayTeam.tla}
                      {match.awayScore?.endsWith("*") && <span style={{ color: "#ef4444", fontSize: "10px" }}>🏏</span>}
                    </span>
                    <span className={styles.tickerRuns}>{match.awayScore?.replace("*", "") || "-"}</span>
                  </div>
                </div>
                <div className={styles.tickerStatus}>
                  {match.statusNote}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category Filter Tabs */}
      <div className={styles.filterSwitcher}>
        <span className={styles.filterSwitcherLabel}>Filter:</span>
        <div className={styles.filterSelectorScroll}>
          <button
            className={`${styles.filterBtn} ${activeTab === "featured" ? styles.activeFilterBtn : ""}`}
            onClick={() => {
              setActiveTab("featured");
              setSearchQuery("");
            }}
          >
            🔥 Featured (Int'l)
          </button>
          <button
            className={`${styles.filterBtn} ${activeTab === "all" ? styles.activeFilterBtn : ""}`}
            onClick={() => {
              setActiveTab("all");
              setSearchQuery("");
            }}
          >
            🏆 All Matches
          </button>
          <button
            className={`${styles.filterBtn} ${activeTab === "womens_wc" ? styles.activeFilterBtn : ""}`}
            onClick={() => {
              setActiveTab("womens_wc");
              setSearchQuery("");
              // Auto focus standings tab to Women T20 World Cup Group A
              setActiveStandingsTab("women_t20_a");
            }}
          >
            🏆 Women's WC
          </button>
          <button
            className={`${styles.filterBtn} ${activeTab === "men" ? styles.activeFilterBtn : ""}`}
            onClick={() => {
              setActiveTab("men");
              setSearchQuery("");
            }}
          >
            👨 Men's Matches
          </button>
          <button
            className={`${styles.filterBtn} ${activeTab === "women" ? styles.activeFilterBtn : ""}`}
            onClick={() => {
              setActiveTab("women");
              setSearchQuery("");
              // Auto focus standings tab to Women T20 World Cup Group A
              setActiveStandingsTab("women_t20_a");
            }}
          >
            👩 Women's Matches
          </button>
          <button
            className={`${styles.filterBtn} ${activeTab === "upcoming" ? styles.activeFilterBtn : ""}`}
            onClick={() => {
              setActiveTab("upcoming");
              setSearchQuery("");
            }}
          >
            📅 Upcoming
          </button>
          <button
            className={`${styles.filterBtn} ${activeTab === "finished" ? styles.activeFilterBtn : ""}`}
            onClick={() => {
              setActiveTab("finished");
              setSearchQuery("");
            }}
          >
            🏁 Results
          </button>
        </div>
      </div>

      {/* Grid Layout */}
      <div className={styles.grid}>
        {/* Left Side: Scorecard & Matches */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>🔥 Scorecards & Schedules</h2>
            <input
              type="text"
              placeholder="Search team or series..."
              value={searchQuery}
              className={styles.searchInput}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {activeTab === "womens_wc" && (
              <div style={{
                background: "linear-gradient(135deg, rgba(239, 68, 68, 0.15) 0%, rgba(6, 182, 212, 0.15) 100%)",
                border: "1px solid rgba(6, 182, 212, 0.3)",
                borderRadius: "16px",
                padding: "16px 20px",
                marginBottom: "12px",
                display: "flex",
                flexDirection: "column",
                gap: "6px"
              }}>
                <h3 style={{ margin: 0, fontSize: "15px", fontWeight: "850", color: "#00f0ff", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  🏆 ICC Women's T20 World Cup 2026 Portal
                </h3>
                <p style={{ margin: 0, fontSize: "12px", color: "#9ca3af" }}>
                  Follow live world cup scores, upcoming schedules (e.g. India W vs Pakistan W), and Group A & B standings points table.
                </p>
              </div>
            )}
            {Object.keys(groupedMatches).length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px", color: "#64748b" }}>
                No active or scheduled matches match your query.
              </div>
            ) : (
              Object.keys(groupedMatches).map(tournamentName => {
                const tournamentMatches = groupedMatches[tournamentName];
                const isIntGroup = tournamentMatches.some(m => m.isInternational);

                return (
                  <div key={tournamentName} className={styles.tournamentGroup}>
                    <h3 className={styles.tournamentHeader}>
                      🏆 {tournamentName}
                      {isIntGroup ? (
                        <span className={styles.internationalBadge}>International</span>
                      ) : (
                        <span className={styles.domesticBadge}>Domestic / Local</span>
                      )}
                    </h3>
                    <div className={styles.matchGrid}>
                      {tournamentMatches.map(match => (
                        <div 
                          key={match.id} 
                          className={styles.matchCard}
                          style={{ cursor: "pointer" }}
                          onClick={() => {
                            setSelectedMatch(match);
                            setActiveModalTab(match.status === "UPCOMING" ? "preview" : "summary");
                          }}
                        >
                          {/* Card Header Meta */}
                          <div className={styles.matchMeta}>
                            <span>{match.type} Match • {match.gender === "women" ? "Women" : "Men"}</span>
                            {match.status === "LIVE" ? (
                              <span className={styles.liveBadge}>
                                <span className={styles.pulseDot}></span>
                                LIVE
                              </span>
                            ) : match.status === "UPCOMING" ? (
                              <span className={styles.upcomingBadge}>UPCOMING</span>
                            ) : (
                              <span style={{ color: "#64748b" }}>FINISHED</span>
                            )}
                          </div>

                          {/* Team 1 Score */}
                          <div className={styles.matchTeams}>
                            <div className={styles.teamRow}>
                              <div className={styles.teamInfo}>
                                <img src={match.homeTeam.flagUrl} alt={match.homeTeam.name} className={styles.flag} />
                                <span className={styles.teamName}>
                                  <span className={styles.teamNameFull}>{match.homeTeam.name}</span>
                                  <span className={styles.teamNameTla}>{match.homeTeam.tla}</span>
                                  {match.homeScore?.endsWith("*") && <span style={{ color: "#ef4444", fontSize: "12px", marginLeft: "6px" }}>🏏</span>}
                                </span>
                              </div>
                              {match.homeScore && (
                                <div className={styles.scoreInfo}>
                                  <span className={styles.runs}>
                                    {match.homeScore.replace("*", "")}
                                  </span>
                                  {match.homeOvers && (
                                    <span className={styles.overs}>
                                      ({match.homeOvers} Ov)
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>

                            {/* Team 2 Score */}
                            <div className={styles.teamRow}>
                              <div className={styles.teamInfo}>
                                <img src={match.awayTeam.flagUrl} alt={match.awayTeam.name} className={styles.flag} />
                                <span className={styles.teamName}>
                                  <span className={styles.teamNameFull}>{match.awayTeam.name}</span>
                                  <span className={styles.teamNameTla}>{match.awayTeam.tla}</span>
                                  {match.awayScore?.endsWith("*") && <span style={{ color: "#ef4444", fontSize: "12px", marginLeft: "6px" }}>🏏</span>}
                                </span>
                              </div>
                              {match.awayScore && (
                                <div className={styles.scoreInfo}>
                                  <span className={styles.runs}>
                                    {match.awayScore.replace("*", "")}
                                  </span>
                                  {match.awayOvers && (
                                    <span className={styles.overs}>
                                      ({match.awayOvers} Ov)
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Google-style Run Chase Card */}
                          {match.status === "LIVE" && match.requiredRuns !== undefined && match.requiredRuns !== null && match.remainingBalls !== undefined && match.remainingBalls !== null && (
                            <div className={styles.chaseCard}>
                              <div className={styles.chaseHeader}>
                                <span className={styles.chaseText}>
                                  Need <strong className={styles.chaseHighlight}>{match.requiredRuns}</strong> runs from <strong className={styles.chaseHighlight}>{match.remainingBalls}</strong> balls
                                </span>
                                <span className={styles.ballsLeftBadge}>
                                  {match.remainingBalls} balls left
                                </span>
                              </div>
                              
                              {match.target && (
                                <div className={styles.progressBarContainer}>
                                  <div 
                                    className={styles.progressBarFill} 
                                    style={{ 
                                      width: `${Math.min(100, Math.max(0, ((match.target - match.requiredRuns) / match.target) * 100))}%` 
                                    }}
                                  />
                                </div>
                              )}
                              
                              <div className={styles.chaseFooter}>
                                <div className={styles.rateCol}>
                                  <span className={styles.rateLabel}>CRR</span>
                                  <span className={styles.rateVal}>{match.crr ? match.crr.toFixed(2) : "0.00"}</span>
                                </div>
                                <div className={styles.rateCol}>
                                  <span className={styles.rateLabel}>RRR</span>
                                  <span className={styles.rateVal} style={{ color: "#ef4444" }}>{match.rrr ? match.rrr.toFixed(2) : "0.00"}</span>
                                </div>
                                {match.target && (
                                  <div className={styles.rateCol} style={{ marginLeft: "auto" }}>
                                    <span className={styles.rateLabel}>Target</span>
                                    <span className={styles.rateVal} style={{ color: "#f59e0b" }}>{match.target}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Match Footer Details */}
                          <div className={styles.matchFooter}>
                            <span className={styles.noteText}>{match.statusNote}</span>
                            {match.status === "LIVE" && match.timeline && match.timeline.length > 0 && (
                              <div className={styles.timeline}>
                                <span className={styles.ballLabel}>This Over:</span>
                                {match.timeline.map((ball, idx) => (
                                  <span key={idx} className={`${styles.ballDot} ${getBallClass(ball)}`}>
                                    {ball}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side: Standings Points Table & Top Performers */}
        <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
          {/* Standings widget */}
          <div className={styles.card}>
            <div className={styles.cardHeader} style={{ flexDirection: "column", alignItems: "flex-start", gap: "10px", borderBottom: "none", paddingBottom: 0 }}>
              <h2 className={styles.cardTitle}>🏆 Tournaments Points Table</h2>
              {/* Secondary navigation for standings tables */}
              <div className={styles.filterSelectorScroll} style={{ width: "100%", padding: "4px 0" }}>
                <button
                  className={`${styles.filterBtn} ${activeStandingsTab === "women_t20_a" ? styles.activeFilterBtn : ""}`}
                  onClick={() => setActiveStandingsTab("women_t20_a")}
                  style={{ fontSize: "11px", padding: "6px 12px" }}
                >
                  T20 WC A (Women)
                </button>
                <button
                  className={`${styles.filterBtn} ${activeStandingsTab === "women_t20_b" ? styles.activeFilterBtn : ""}`}
                  onClick={() => setActiveStandingsTab("women_t20_b")}
                  style={{ fontSize: "11px", padding: "6px 12px" }}
                >
                  T20 WC B (Women)
                </button>
                <button
                  className={`${styles.filterBtn} ${activeStandingsTab === "men_wtc" ? styles.activeFilterBtn : ""}`}
                  onClick={() => setActiveStandingsTab("men_wtc")}
                  style={{ fontSize: "11px", padding: "6px 12px" }}
                >
                  Test WTC (Men)
                </button>
                <button
                  className={`${styles.filterBtn} ${activeStandingsTab === "women_odi" ? styles.activeFilterBtn : ""}`}
                  onClick={() => setActiveStandingsTab("women_odi")}
                  style={{ fontSize: "11px", padding: "6px 12px" }}
                >
                  ODI Champ (Women)
                </button>
              </div>
            </div>

            {activeStandings ? (
              <div className={styles.tableWrapper} style={{ marginTop: "10px" }}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th className={styles.posCol}>Pos</th>
                      <th>Team</th>
                      <th style={{ textAlign: "center" }}>P</th>
                      <th style={{ textAlign: "center" }}>W</th>
                      <th style={{ textAlign: "center" }}>L</th>
                      <th style={{ textAlign: "center" }} className={styles.hideNarrow}>D/NR</th>
                      <th style={{ textAlign: "center" }} className={styles.pointsCol}>Pts</th>
                      <th style={{ textAlign: "center" }} className={styles.hideNarrow}>
                        {activeStandingsTab === "men_wtc" ? "PCT" : "NRR"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeStandings.rows.map(row => (
                      <tr key={row.position}>
                        <td className={`${styles.posCol} ${row.position <= 2 ? styles.posQualified : ""}`}>
                          {row.position}
                        </td>
                        <td>
                          <div className={styles.teamCol}>
                            <img src={row.team.flagUrl} alt={row.team.name} className={styles.flag} style={{ width: 18, height: 12 }} />
                            <span>
                              <span className={styles.teamNameFull}>{row.team.shortName}</span>
                              <span className={styles.teamNameTla}>{row.team.tla}</span>
                            </span>
                          </div>
                        </td>
                        <td style={{ textAlign: "center", fontWeight: "600" }}>{row.played}</td>
                        <td style={{ textAlign: "center" }}>{row.won}</td>
                        <td style={{ textAlign: "center" }}>{row.lost}</td>
                        <td style={{ textAlign: "center" }} className={styles.hideNarrow}>{row.drawOrNr}</td>
                        <td style={{ textAlign: "center" }} className={styles.pointsCol}>{row.points}</td>
                        <td style={{ textAlign: "center", color: "#9ca3af" }} className={styles.hideNarrow}>
                          {row.pctOrNrr}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div style={{ textAlign: "center", padding: "20px", color: "#64748b" }}>
                No standings data loaded.
              </div>
            )}
          </div>


        </div>
      </div>

      <div className={styles.footerNote}>
        Cricket Live Center processes live scores directly from ESPN XML feeds and updates ball-by-ball.
      </div>

      {/* Match Center Detail Modal */}
      {selectedMatch && (() => {
        const details = getMatchDetails(selectedMatch.id, selectedMatch.homeTeam.name, selectedMatch.awayTeam.name);
        const activeStandingGroup = standings.find(s => s.rows.some(r => r.team.name.toLowerCase().includes(selectedMatch.homeTeam.name.toLowerCase()) || r.team.name.toLowerCase().includes(selectedMatch.awayTeam.name.toLowerCase())));
        return (
          <div className={styles.modalOverlay} onClick={() => setSelectedMatch(null)}>
            <div className={styles.modalCard} onClick={e => e.stopPropagation()}>
              <button className={styles.modalClose} onClick={() => setSelectedMatch(null)}>×</button>
              
              {/* Modal Header */}
              <div className={styles.modalHeader}>
                <span className={styles.modalMeta}>{selectedMatch.tournament}</span>
                <div className={styles.modalTeamsBox}>
                  <div className={styles.modalTeamBlock}>
                    <img src={selectedMatch.homeTeam.flagUrl} alt="" className={styles.modalFlag} />
                    <div className={styles.modalTeamDetails}>
                      <span className={styles.modalTeamName}>{selectedMatch.homeTeam.name}</span>
                      {selectedMatch.homeScore && (
                        <span className={styles.modalScoreText}>
                          {selectedMatch.homeScore.replace("*", "")}
                          {selectedMatch.homeOvers && <span style={{ fontSize: "12px", color: "#64748b", marginLeft: "6px" }}>({selectedMatch.homeOvers} Ov)</span>}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className={styles.modalVS}>vs</div>
                  
                  <div className={`${styles.modalTeamBlock} ${styles.modalTeamBlockRight}`}>
                    <img src={selectedMatch.awayTeam.flagUrl} alt="" className={styles.modalFlag} />
                    <div className={styles.modalTeamDetails}>
                      <span className={styles.modalTeamName}>{selectedMatch.awayTeam.name}</span>
                      {selectedMatch.awayScore && (
                        <span className={styles.modalScoreText}>
                          {selectedMatch.awayScore.replace("*", "")}
                          {selectedMatch.awayOvers && <span style={{ fontSize: "12px", color: "#64748b", marginLeft: "6px" }}>({selectedMatch.awayOvers} Ov)</span>}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div style={{ fontSize: "13px", fontWeight: "700", color: "#f59e0b" }}>
                  {selectedMatch.statusNote}
                </div>
              </div>
              
              {/* Modal Tabs navigation */}
              <div className={styles.modalTabs}>
                {(["summary", "preview", "stats", "news", "squads", "table", "videos", "photos"] as const).map(tab => (
                  <button
                    key={tab}
                    className={`${styles.modalTabBtn} ${activeModalTab === tab ? styles.activeModalTabBtn : ""}`}
                    onClick={() => setActiveModalTab(tab)}
                  >
                    {tab.toUpperCase()}
                  </button>
                ))}
              </div>
              
              {/* Modal Content panels */}
              <div className={styles.modalContentScroll}>
                {activeModalTab === "summary" && (
                  <div>
                    <h4 className={styles.squadTeamTitle}>Match Summary</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "14px" }}>
                      <div style={{ display: "flex", alignSelf: "stretch", justifyContent: "space-between", borderBottom: "1px solid var(--cr-table-td-border)", paddingBottom: "10px" }}>
                        <span style={{ fontWeight: "700" }}>Status</span>
                        <span style={{ color: "#f59e0b", fontWeight: "700" }}>{selectedMatch.status}</span>
                      </div>
                      {selectedMatch.homeScore && (
                        <div style={{ display: "flex", alignSelf: "stretch", justifyContent: "space-between", borderBottom: "1px solid var(--cr-table-td-border)", paddingBottom: "10px" }}>
                          <span style={{ fontWeight: "700" }}>{selectedMatch.homeTeam.name}</span>
                          <span>{selectedMatch.homeScore} {selectedMatch.homeOvers ? `(${selectedMatch.homeOvers} Ov)` : ""}</span>
                        </div>
                      )}
                      {selectedMatch.awayScore && (
                        <div style={{ display: "flex", alignSelf: "stretch", justifyContent: "space-between", borderBottom: "1px solid var(--cr-table-td-border)", paddingBottom: "10px" }}>
                          <span style={{ fontWeight: "700" }}>{selectedMatch.awayTeam.name}</span>
                          <span>{selectedMatch.awayScore} {selectedMatch.awayOvers ? `(${selectedMatch.awayOvers} Ov)` : ""}</span>
                        </div>
                      )}
                      <div style={{ padding: "12px", background: "rgba(255,255,255,0.02)", borderRadius: "8px", fontSize: "13px", fontStyle: "italic", color: "#9ca3af" }}>
                        {selectedMatch.statusNote}
                      </div>
                    </div>
                  </div>
                )}
                
                {activeModalTab === "preview" && (
                  <div>
                    <h4 className={styles.previewHeading}>{selectedMatch.homeTeam.name} vs {selectedMatch.awayTeam.name} Match Preview</h4>
                    <p className={styles.previewText}>
                      {details.preview}
                    </p>
                  </div>
                )}
                
                {activeModalTab === "squads" && (
                  <div className={styles.squadGrid}>
                    <div className={styles.squadColumn}>
                      <h4 className={styles.squadTeamTitle}>{selectedMatch.homeTeam.name} Squad</h4>
                      {details.squads.home.map((p, idx) => (
                        <div key={idx} className={styles.squadPlayer}>{p}</div>
                      ))}
                    </div>
                    <div className={styles.squadColumn}>
                      <h4 className={styles.squadTeamTitle}>{selectedMatch.awayTeam.name} Squad</h4>
                      {details.squads.away.map((p, idx) => (
                        <div key={idx} className={styles.squadPlayer}>{p}</div>
                      ))}
                    </div>
                  </div>
                )}
                
                {activeModalTab === "stats" && (
                  <div className={styles.statsBox}>
                    <h4 className={styles.squadTeamTitle}>Head-to-Head & Team Form</h4>
                    <div className={styles.h2hSummaryText}>
                      {details.stats.h2hSummary}
                    </div>
                    
                    {(() => {
                      const total = details.stats.headToHead.homeWins + details.stats.headToHead.awayWins + details.stats.headToHead.drawsOrNrs;
                      const hPct = total > 0 ? (details.stats.headToHead.homeWins / total) * 100 : 50;
                      return (
                        <div className={styles.statsBarGroup}>
                          <div className={styles.statsBarLabel}>
                            <span>{selectedMatch.homeTeam.name} ({details.stats.headToHead.homeWins} wins)</span>
                            <span>{selectedMatch.awayTeam.name} ({details.stats.headToHead.awayWins} wins)</span>
                          </div>
                          <div className={styles.comparisonBar}>
                            <div className={styles.comparisonFillHome} style={{ width: `${hPct}%` }}></div>
                            <div className={styles.comparisonFillAway} style={{ width: `${100 - hPct}%` }}></div>
                          </div>
                        </div>
                      );
                    })()}
                    
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "14px" }}>
                      <div>
                        <span style={{ fontSize: "11px", fontWeight: "800", color: "#64748b", textTransform: "uppercase" }}>{selectedMatch.homeTeam.tla} Form</span>
                        <div className={styles.formIndicatorRow} style={{ marginTop: "6px" }}>
                          {details.stats.homeForm.map((f, idx) => (
                            <span key={idx} className={`${styles.formDot} ${f === 'W' ? styles.formW : f === 'L' ? styles.formL : styles.formD}`}>
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span style={{ fontSize: "11px", fontWeight: "800", color: "#64748b", textTransform: "uppercase" }}>{selectedMatch.awayTeam.tla} Form</span>
                        <div className={styles.formIndicatorRow} style={{ marginTop: "6px" }}>
                          {details.stats.awayForm.map((f, idx) => (
                            <span key={idx} className={`${styles.formDot} ${f === 'W' ? styles.formW : f === 'L' ? styles.formL : styles.formD}`}>
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {activeModalTab === "news" && (
                  <div>
                    <h4 className={styles.squadTeamTitle}>Match News Headlines</h4>
                    <div style={{ marginTop: "14px" }}>
                      {details.news.map((item, idx) => (
                        <div key={idx} className={styles.newsArticle}>
                          <div className={styles.newsHeadline}>{item.title}</div>
                          <div className={styles.newsMeta}>
                            <span>{item.source}</span>
                            <span>•</span>
                            <span>{item.time}</span>
                          </div>
                          <div className={styles.newsSummary}>{item.summary}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {activeModalTab === "table" && (
                  <div>
                    <h4 className={styles.squadTeamTitle}>Tournament Standings</h4>
                    {activeStandingGroup ? (
                      <div className={styles.tableWrapper} style={{ marginTop: "14px" }}>
                        <table className={styles.table}>
                          <thead>
                            <tr>
                              <th className={styles.posCol}>Pos</th>
                              <th>Team</th>
                              <th style={{ textAlign: "center" }}>P</th>
                              <th style={{ textAlign: "center" }}>W</th>
                              <th style={{ textAlign: "center" }}>L</th>
                              <th style={{ textAlign: "center" }} className={styles.hideNarrow}>D/NR</th>
                              <th style={{ textAlign: "center" }} className={styles.pointsCol}>Pts</th>
                            </tr>
                          </thead>
                          <tbody>
                            {activeStandingGroup.rows.map(row => (
                              <tr key={row.position} style={{ background: row.team.name.toLowerCase().includes(selectedMatch.homeTeam.name.toLowerCase()) || row.team.name.toLowerCase().includes(selectedMatch.awayTeam.name.toLowerCase()) ? "rgba(6, 182, 212, 0.08)" : undefined }}>
                                <td className={`${styles.posCol} ${row.position <= 2 ? styles.posQualified : ""}`}>
                                  {row.position}
                                </td>
                                <td>
                                  <div className={styles.teamCol}>
                                    <img src={row.team.flagUrl} alt="" className={styles.flag} style={{ width: 18, height: 12 }} />
                                    <span>{row.team.shortName}</span>
                                  </div>
                                </td>
                                <td style={{ textAlign: "center", fontWeight: "600" }}>{row.played}</td>
                                <td style={{ textAlign: "center" }}>{row.won}</td>
                                <td style={{ textAlign: "center" }}>{row.lost}</td>
                                <td style={{ textAlign: "center" }} className={styles.hideNarrow}>{row.drawOrNr}</td>
                                <td style={{ textAlign: "center" }} className={styles.pointsCol}>{row.points}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div style={{ textAlign: "center", padding: "20px", color: "#64748b" }}>
                        No standings loaded for this group.
                      </div>
                    )}
                  </div>
                )}
                
                {activeModalTab === "videos" && (
                  <div className={styles.mediaGrid}>
                    {details.videos.map((vid, idx) => (
                      <div key={idx} className={styles.mediaTile}>
                        <div className={styles.mediaImgWrapper}>
                          <img src={vid.thumbnail} alt="" className={styles.mediaImg} />
                          <div className={styles.playIconOverlay}>▶</div>
                          <span className={styles.videoDuration}>{vid.duration}</span>
                        </div>
                        <div className={styles.mediaCaption}>{vid.title}</div>
                      </div>
                    ))}
                  </div>
                )}
                
                {activeModalTab === "photos" && (
                  <div className={styles.mediaGrid}>
                    {details.photos.map((pic, idx) => (
                      <div key={idx} className={styles.mediaTile} style={{ cursor: "zoom-in" }}>
                        <div className={styles.mediaImgWrapper} style={{ height: "150px" }}>
                          <img src={pic} alt="" className={styles.mediaImg} style={{ opacity: 1 }} />
                        </div>
                        <div className={styles.mediaCaption}>Practice session gallery #{idx + 1}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
