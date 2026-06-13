"use client";

import React, { useState, useEffect } from "react";
import styles from "./football.module.css";

interface Team {
  id: number;
  name: string;
  shortName: string;
  tla?: string;
  crest: string;
}

interface TableRow {
  position: number;
  team: Team;
  playedGames: number;
  won: number;
  draw: number;
  lost: number;
  points: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  form: string | null;
  groupName?: string;
}

interface Standing {
  group?: string;
  table: TableRow[];
}

interface Scorer {
  player: {
    id: number;
    name: string;
  };
  team: Team;
  goals: number;
}

interface Match {
  id: number;
  utcDate: string;
  status: string;
  matchday: number;
  homeTeam: Team;
  awayTeam: Team;
  stage?: string;
  group?: string | null;
  score?: {
    fullTime?: {
      home: number | null;
      away: number | null;
    }
  };
}

interface LeagueData {
  standings: Standing[];
  scorers: Scorer[];
  matches: Match[];
}

interface DashboardProps {
  wc: LeagueData;
  isDemo: boolean;
}

export default function FootballDashboard({ wc, isDemo }: DashboardProps) {
  const [selectedGroup, setSelectedGroup] = useState("Group A");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    // 1.8 seconds of loader, then 400ms fade-out transition
    const fadeTimer = setTimeout(() => setFade(true), 1800);
    const loadTimer = setTimeout(() => setLoading(false), 2200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(loadTimer);
    };
  }, []);

  const currentScorers = wc.scorers || [];
  const currentMatches = wc.matches || [];

  const getFilteredStandings = () => {
    if (searchQuery.trim() === "") {
      const groupStanding = wc.standings.find(st => st.group === selectedGroup);
      return groupStanding?.table || [];
    } else {
      const results: TableRow[] = [];
      wc.standings.forEach(st => {
        const groupName = st.group || "Unknown Group";
        st.table.forEach(row => {
          if (
            row.team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.team.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.team.tla?.toLowerCase().includes(searchQuery.toLowerCase())
          ) {
            results.push({ ...row, groupName });
          }
        });
      });
      return results;
    }
  };

  const filteredStandings = getFilteredStandings();

  const formatMatchDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const getTableTitle = () => {
    return searchQuery ? "🔍 World Cup Search Results" : `🏆 ${selectedGroup} Standings`;
  };

  const getPositionClass = (pos: number) => {
    if (pos <= 2) return styles.posQualified;
    if (pos === 3) return styles.posPlayoff;
    return styles.posEliminated;
  };

  return (
    <div className={styles.container}>
      {/* Cinematic Loader Overlay */}
      {loading && (
        <div className={`${styles.loaderOverlay} ${fade ? styles.loaderFadeOut : ""}`}>
          <div className={styles.loaderContent}>
            <div className={styles.trophyContainer}>
              <svg className={styles.loaderTrophy} viewBox="0 0 100 100" width="150" height="150">
                <defs>
                  <linearGradient id="trophyGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFE259" />
                    <stop offset="30%" stopColor="#FFA751" />
                    <stop offset="70%" stopColor="#FFE259" />
                    <stop offset="100%" stopColor="#FFA751" />
                  </linearGradient>
                  <radialGradient id="trophyGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="50" cy="50" r="45" fill="url(#trophyGlow)" className={styles.glowPulse} />
                <path d="M50 15 C42 15 38 23 42 31 C45 37 44 43 40 47 C35 52 35 60 42 66 L44 76 C44 78 38 80 38 83 L62 83 C62 80 56 78 56 76 L58 66 C65 60 65 52 60 47 C56 43 55 37 58 31 C62 23 58 15 50 15 Z" fill="url(#trophyGold)" />
                <rect x="42" y="70" width="16" height="3" rx="1.5" fill="#059669" />
                <rect x="41" y="75" width="18" height="3" rx="1.5" fill="#059669" />
                <path d="M36 28 Q50 35 64 28" fill="none" stroke="#FFA751" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M39 44 Q50 50 61 44" fill="none" stroke="#FFA751" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <h2 className={styles.loaderTitle}>FIFA WORLD CUP 2026™</h2>
            <div className={styles.hostCitiesLoader}>USA &nbsp;•&nbsp; MEXICO &nbsp;•&nbsp; CANADA</div>
            <div className={styles.progressBarWrapper}>
              <div className={styles.progressBar}></div>
            </div>
            <div className={styles.loaderStatus}>Connecting to live tournament feeds...</div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.hostBadge}>
          🇺🇸 USA &nbsp;•&nbsp; 🇲🇽 MEXICO &nbsp;•&nbsp; 🇨🇦 CANADA 2026
        </div>
        <h1 className={styles.title}>
          ⚽ <span className={styles.gradientText}>FIFA World Cup 2026™ Center</span>
        </h1>
        <p style={{ color: "#9ca3af", fontSize: "14px", margin: "0 0 16px 0" }}>
          Real-time group standings, match schedules, and top scorers live from United States, Mexico, and Canada.
        </p>

        {isDemo ? (
          <span className={`${styles.badge} ${styles.badgeDemo}`}>
            <span className={styles.pulseDot}></span>
            Demo Mode (Live sync enabled in production environment variables)
          </span>
        ) : (
          <span className={`${styles.badge} ${styles.badgeLive}`}>
            <span className={styles.pulseDot}></span>
            Live Mode (Syncing automatically after match finishes)
          </span>
        )}
      </header>

      {/* World Cup Group Switcher */}
      {!searchQuery && (
        <div className={styles.groupSwitcher}>
          <span className={styles.groupSwitcherLabel}>Group:</span>
          <div className={styles.groupSelectorScroll}>
            {["Group A", "Group B", "Group C", "Group D", "Group E", "Group F", "Group G", "Group H", "Group I", "Group J", "Group K", "Group L"].map(grp => (
              <button
                key={grp}
                className={`${styles.groupBtn} ${selectedGroup === grp ? styles.activeGroupBtn : ""}`}
                onClick={() => setSelectedGroup(grp)}
              >
                {grp.replace("Group ", "")}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Grid */}
      <div className={styles.grid}>
        {/* Left Column: Standings */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>{getTableTitle()}</h2>
            <div style={{ display: "flex", gap: "10px" }}>
              <input
                type="text"
                placeholder="Search team globally..."
                value={searchQuery}
                className={styles.searchInput}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.posCol}>Pos</th>
                  <th>Team</th>
                  <th style={{ textAlign: "center" }}>MP</th>
                  <th style={{ textAlign: "center" }} className={styles.hideNarrow}>W</th>
                  <th style={{ textAlign: "center" }} className={styles.hideNarrow}>D</th>
                  <th style={{ textAlign: "center" }} className={styles.hideNarrow}>L</th>
                  <th style={{ textAlign: "center" }} className={styles.hideMobile}>GF</th>
                  <th style={{ textAlign: "center" }} className={styles.hideMobile}>GA</th>
                  <th style={{ textAlign: "center" }}>GD</th>
                  <th style={{ textAlign: "center" }} className={styles.pointsCol}>Pts</th>
                  <th className={styles.hideMobile}>Form</th>
                </tr>
              </thead>
              <tbody>
                {filteredStandings.length === 0 ? (
                  <tr>
                    <td colSpan={11} style={{ textAlign: "center", padding: "40px", color: "#64748b" }}>
                      No teams matched your query.
                    </td>
                  </tr>
                ) : (
                  filteredStandings.map((row, idx) => (
                    <tr key={row.team.id || idx}>
                      <td className={`${styles.posCol} ${getPositionClass(row.position)}`}>{row.position}</td>
                      <td>
                        <div className={styles.teamCol}>
                          <img
                            src={row.team.crest}
                            alt={row.team.name}
                            className={styles.crest}
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "/placeholder-crest.png";
                            }}
                          />
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span className={styles.teamNameFull}>
                              {row.team.shortName || row.team.name}
                            </span>
                            <span className={styles.teamNameTla}>
                              {row.team.tla || row.team.shortName || row.team.name}
                            </span>
                            {row.groupName && (
                              <span className={styles.searchGroupBadge}>
                                {row.groupName}
                              </span>
                            )}
                          </span>
                        </div>
                      </td>
                      <td style={{ textAlign: "center", fontWeight: "600" }}>{row.playedGames}</td>
                      <td style={{ textAlign: "center" }} className={styles.hideNarrow}>{row.won}</td>
                      <td style={{ textAlign: "center" }} className={styles.hideNarrow}>{row.draw}</td>
                      <td style={{ textAlign: "center" }} className={styles.hideNarrow}>{row.lost}</td>
                      <td style={{ textAlign: "center", color: "#9ca3af" }} className={styles.hideMobile}>{row.goalsFor}</td>
                      <td style={{ textAlign: "center", color: "#9ca3af" }} className={styles.hideMobile}>{row.goalsAgainst}</td>
                      <td style={{ textAlign: "center" }}>
                        {row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}
                      </td>
                      <td style={{ textAlign: "center" }} className={styles.pointsCol}>{row.points}</td>
                      <td className={styles.hideMobile}>
                        <div className={styles.formCol}>
                          {row.form ? (
                            row.form.split("").map((f, i) => (
                              <span
                                key={i}
                                className={`${styles.formBadge} ${
                                  f === "W" ? styles.formW : f === "L" ? styles.formL : styles.formD
                                }`}
                              >
                                {f}
                              </span>
                            ))
                          ) : (
                            <span style={{ color: "#4b5563", fontSize: "12px" }}>-</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Scorers & Upcoming */}
        <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
          {/* Top Scorers */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>👟 Top Scorers</h2>
            </div>
            <div className={styles.list}>
              {currentScorers.length === 0 ? (
                <div style={{ padding: "20px", textAlign: "center", color: "#64748b" }}>
                  No scorer details available.
                </div>
              ) : (
                currentScorers.map((s, idx) => (
                  <div key={idx} className={styles.listItem}>
                    <div className={styles.playerInfo}>
                      <span style={{ fontSize: "14px", fontWeight: "700", color: "#9ca3af" }}>{idx + 1}</span>
                      <div>
                        <div className={styles.playerName}>{s.player.name}</div>
                        <div className={styles.playerTeam}>{s.team.shortName || s.team.name}</div>
                      </div>
                    </div>
                    <div className={styles.playerGoals}>{s.goals} G</div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Upcoming Matches */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>🗓️ Matches Schedule</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
              {currentMatches.length === 0 ? (
                <div style={{ padding: "20px", textAlign: "center", color: "#64748b" }}>
                  No upcoming matches scheduled.
                </div>
              ) : (
                currentMatches.map(match => (
                  <div key={match.id} className={styles.matchCard}>
                    <div className={styles.matchHeader}>
                      <span>
                        {match.stage ? match.stage.replace(/_/g, " ") : `Matchday ${match.matchday}`}
                        {match.group ? ` • ${match.group}` : ""}
                      </span>
                      <span>{formatMatchDate(match.utcDate)}</span>
                    </div>
                    <div className={styles.matchTeams}>
                      <div className={styles.matchTeam}>
                        <span className={styles.matchTeamName}>
                          <img
                            src={match.homeTeam.crest}
                            alt={match.homeTeam.name}
                            className={styles.crest}
                            style={{ width: 16, height: 16 }}
                          />
                          <span className={styles.teamNameFull}>
                            {match.homeTeam.shortName || match.homeTeam.name}
                          </span>
                          <span className={styles.teamNameTla}>
                            {match.homeTeam.tla || match.homeTeam.shortName || match.homeTeam.name}
                          </span>
                        </span>
                        {match.status === "FINISHED" && (
                          <span className={styles.matchScore}>{match.score?.fullTime?.home}</span>
                        )}
                      </div>
                      <div className={styles.matchTeam}>
                        <span className={styles.matchTeamName}>
                          <img
                            src={match.awayTeam.crest}
                            alt={match.awayTeam.name}
                            className={styles.crest}
                            style={{ width: 16, height: 16 }}
                          />
                          <span className={styles.teamNameFull}>
                            {match.awayTeam.shortName || match.awayTeam.name}
                          </span>
                          <span className={styles.teamNameTla}>
                            {match.awayTeam.tla || match.awayTeam.shortName || match.awayTeam.name}
                          </span>
                        </span>
                        {match.status === "FINISHED" && (
                          <span className={styles.matchScore}>{match.score?.fullTime?.away}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footerNote}>
        Data provided dynamically via Football-Data.org. Cached server-side hourly to ensure speed and rate limits compliance.
      </div>
    </div>
  );
}
