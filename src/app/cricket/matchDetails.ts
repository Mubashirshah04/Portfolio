export interface MatchDetails {
  preview: string;
  squads: {
    home: string[];
    away: string[];
  };
  stats: {
    h2hSummary: string;
    homeForm: string[];
    awayForm: string[];
    headToHead: {
      homeWins: number;
      awayWins: number;
      drawsOrNrs: number;
    };
  };
  news: {
    title: string;
    source: string;
    summary: string;
    time: string;
  }[];
  videos: {
    title: string;
    duration: string;
    thumbnail: string;
  }[];
  photos: string[];
}

export function getMatchDetails(matchId: number, homeTeam: string, awayTeam: string): MatchDetails {
  // 1. Special Case: India Women vs Pakistan Women (T20 World Cup 2026)
  if (matchId === 882003 || (homeTeam.toLowerCase().includes("india") && awayTeam.toLowerCase().includes("pakistan") && homeTeam.toLowerCase().includes("women"))) {
    return {
      preview: `Sunday at T20 World Cup: It's India vs Pakistan, and a debut for Netherlands

Fatima Sana had an injury scare but will "hopefully" play on Sunday in the double-header in Birmingham.

The high-intensity clash between arch-rivals India Women and Pakistan Women is set to light up Edgbaston on Sunday. For India, the tournament presents a major chance to secure their first-ever ICC T20 World Cup trophy. Harmanpreet Kaur's squad boasts excellent balance, with Smriti Mandhana and Shafali Verma leading the batting charge, backed by the versatile Deepti Sharma and wicketkeeper Richa Ghosh.

On the other hand, Pakistan Women enter the tournament under the leadership of young sensation Fatima Sana. Despite a minor calf strain during the training session, team sources confirm that the skipper has recovered well and is fully prepared to take the field. Netherlands Women will also make their historic debut on the same day against Sri Lanka in the double-header fixture.`,
      squads: {
        home: [
          "Harmanpreet Kaur (c)",
          "Smriti Mandhana (vc)",
          "Shafali Verma",
          "Jemimah Rodrigues",
          "Deepti Sharma",
          "Richa Ghosh (wk)",
          "Yastika Bhatia",
          "Pooja Vastrakar",
          "Arundhati Reddy",
          "Renuka Singh Thakur",
          "Shreyanka Patil",
          "Radha Yadav",
          "Sajeevan Sajana"
        ],
        away: [
          "Fatima Sana (c)",
          "Muneeba Ali (wk)",
          "Gull Feroza",
          "Sidra Amin",
          "Nida Dar",
          "Aliya Riaz",
          "Sadaf Shamas",
          "Diana Baig",
          "Nashra Sandhu",
          "Sadia Iqbal",
          "Syeda Aroob Shah",
          "Tasmia Rubab",
          "Omaima Sohail"
        ]
      },
      stats: {
        h2hSummary: "India Women have dominated the T20 matches against Pakistan Women, winning 12 out of 15 face-offs.",
        homeForm: ["W", "W", "L", "W", "W"],
        awayForm: ["L", "L", "W", "L", "L"],
        headToHead: {
          homeWins: 12,
          awayWins: 3,
          drawsOrNrs: 0
        }
      },
      news: [
        {
          title: "Fatima Sana declared fit for the marquee clash against India Women",
          source: "Shah Insights Sports",
          summary: "Pakistan captain Fatima Sana has recovered from a calf scare and is ready to lead the team on Sunday in Birmingham.",
          time: "1 hour ago"
        },
        {
          title: "Harmanpreet Kaur: 'We are focusing on our strengths rather than the opposition'",
          source: "Cricinfo Feed",
          summary: "India skipper emphasizes team balance and aggressive intent in the pre-match press conference at Edgbaston.",
          time: "4 hours ago"
        }
      ],
      videos: [
        {
          title: "Match Preview: India Women vs Pakistan Women - Birmingham Double-Header",
          duration: "4:15",
          thumbnail: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500&auto=format&fit=crop&q=60"
        },
        {
          title: "Fatima Sana's training session interview & injury status update",
          duration: "2:40",
          thumbnail: "https://images.unsplash.com/photo-1540747737956-378724044a0a?w=500&auto=format&fit=crop&q=60"
        }
      ],
      photos: [
        "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1624526267801-7fa155986895?w=500&auto=format&fit=crop&q=60"
      ]
    };
  }

  // 2. Special Case: Australia Women vs Pakistan Women (LIVE Match)
  if (matchId === 882002 || (homeTeam.toLowerCase().includes("australia") && awayTeam.toLowerCase().includes("pakistan") && homeTeam.toLowerCase().includes("women"))) {
    return {
      preview: `World Cup Group Stage: Dominant Australia Women take on Pakistan Women in critical clash

Australia Women are heavy favorites to secure another victory in the group stage. Alyssa Healy's side comes off a series of spectacular wins. Pakistan Women will need to play out of their skin to pull off an upset. The focus will be on the spin departments of both sides on a dry wicket.`,
      squads: {
        home: [
          "Alyssa Healy (c/wk)",
          "Beth Mooney",
          "Ellyse Perry",
          "Ashleigh Gardner",
          "Phoebe Litchfield",
          "Grace Harris",
          "Georgia Wareham",
          "Annabel Sutherland",
          "Sophie Molineux",
          "Megan Schutt",
          "Darcie Brown"
        ],
        away: [
          "Fatima Sana (c)",
          "Muneeba Ali (wk)",
          "Sidra Amin",
          "Gull Feroza",
          "Nida Dar",
          "Aliya Riaz",
          "Omaima Sohail",
          "Tuba Hassan",
          "Diana Baig",
          "Nashra Sandhu",
          "Sadia Iqbal"
        ]
      },
      stats: {
        h2hSummary: "Australia Women have won all 10 previous T20 World Cup clashes against Pakistan Women.",
        homeForm: ["W", "W", "W", "W", "W"],
        awayForm: ["L", "W", "L", "L", "W"],
        headToHead: {
          homeWins: 10,
          awayWins: 0,
          drawsOrNrs: 0
        }
      },
      news: [
        {
          title: "Alyssa Healy: 'We cannot take Pakistan's spin bowlers lightly'",
          source: "ICC Media",
          summary: "Australian skipper highlights spin threats on wearing pitches during the post-practice session.",
          time: "2 hours ago"
        }
      ],
      videos: [
        {
          title: "Australia W vs Pakistan W - Highlights & Key Moments",
          duration: "8:50",
          thumbnail: "https://images.unsplash.com/photo-1540747737956-378724044a0a?w=500&auto=format&fit=crop&q=60"
        }
      ],
      photos: [
        "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=500&auto=format&fit=crop&q=60"
      ]
    };
  }

  // 3. Special Case: India vs Pakistan (Men's T20 World Cup)
  if (matchId === 882001 || (homeTeam.toLowerCase().includes("india") && awayTeam.toLowerCase().includes("pakistan"))) {
    return {
      preview: `Super 8s Marquee: India vs Pakistan at Men's T20 World Cup

Arch-rivals clash once again in front of a packed stadium in Barbados. India batting powerhouse Rohit Sharma and Virat Kohli aim to post a major total against the high-pace attack of Pakistan spearheaded by Shaheen Afridi and Naseem Shah. With crucial Super 8 points on the line, neither team can afford to slip up.`,
      squads: {
        home: [
          "Rohit Sharma (c)",
          "Yashasvi Jaiswal",
          "Virat Kohli",
          "Suryakumar Yadav",
          "Rishabh Pant (wk)",
          "Hardik Pandya (vc)",
          "Ravindra Jadeja",
          "Axar Patel",
          "Jasprit Bumrah",
          "Arshdeep Singh",
          "Mohammed Siraj"
        ],
        away: [
          "Babar Azam (c)",
          "Mohammad Rizwan (wk)",
          "Saim Ayub",
          "Fakhar Zaman",
          "Shadab Khan",
          "Iftikhar Ahmed",
          "Imad Wasim",
          "Shaheen Shah Afridi",
          "Naseem Shah",
          "Haris Rauf",
          "Mohammad Amir"
        ]
      },
      stats: {
        h2hSummary: "India Men hold a 9-3 win record against Pakistan in ICC Men's T20 World Cup tournaments.",
        homeForm: ["W", "W", "W", "L", "W"],
        awayForm: ["L", "W", "W", "L", "L"],
        headToHead: {
          homeWins: 9,
          awayWins: 3,
          drawsOrNrs: 0
        }
      },
      news: [
        {
          title: "Babar Azam: 'Early wickets will be the key to restricting India'",
          source: "Sports Digest",
          summary: "Pakistan skipper expects help for the pacers on a fresh Barbadian pitch in the morning session.",
          time: "30 mins ago"
        }
      ],
      videos: [
        {
          title: "The Legacy: Greatest India vs Pakistan T20 World Cup Clashes",
          duration: "12:15",
          thumbnail: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500&auto=format&fit=crop&q=60"
        }
      ],
      photos: [
        "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500&auto=format&fit=crop&q=60"
      ]
    };
  }

  // 4. Default Generic Fallback for All Other Matches
  return {
    preview: `Match Preview: ${homeTeam} vs ${awayTeam}

A highly anticipated encounter as ${homeTeam} takes on ${awayTeam}. Both sides have prepared intensely for this fixture. Pitch conditions indicate a balanced surface with some assistance for the spinners in the latter half. Team winning the toss is likely to bat first.`,
    squads: {
      home: [
        "Player 1 (c)",
        "Player 2",
        "Player 3",
        "Player 4 (wk)",
        "Player 5",
        "Player 6",
        "Player 7",
        "Player 8",
        "Player 9",
        "Player 10",
        "Player 11"
      ],
      away: [
        "Player A (c)",
        "Player B",
        "Player C (wk)",
        "Player D",
        "Player E",
        "Player F",
        "Player G",
        "Player H",
        "Player I",
        "Player J",
        "Player K"
      ]
    },
    stats: {
      h2hSummary: `Recent encounters between ${homeTeam} and ${awayTeam} have yielded competitive cricket, with both teams sharing recent wins.`,
      homeForm: ["W", "L", "W", "W", "L"],
      awayForm: ["L", "W", "L", "L", "W"],
      headToHead: {
        homeWins: 4,
        awayWins: 4,
        drawsOrNrs: 1
      }
    },
    news: [
      {
        title: `${homeTeam} camp remains confident ahead of the crucial fixture`,
        source: "Local Cricket Gazette",
        summary: "Coaches express satisfaction with training preparations and state of pitch in recent briefings.",
        time: "5 hours ago"
      }
    ],
    videos: [
      {
        title: `${homeTeam} vs ${awayTeam} - Pitch Report & Training Session Brief`,
        duration: "3:30",
        thumbnail: "https://images.unsplash.com/photo-1540747737956-378724044a0a?w=500&auto=format&fit=crop&q=60"
      }
    ],
    photos: [
      "https://images.unsplash.com/photo-1540747737956-378724044a0a?w=500&auto=format&fit=crop&q=60"
    ]
  };
}
